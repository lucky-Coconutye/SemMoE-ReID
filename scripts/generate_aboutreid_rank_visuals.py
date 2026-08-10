import os
import sys
from pathlib import Path

import numpy as np
import torch
import torch.nn.functional as F
from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, "/autodl-fs/data/idea2-mambapro")

from config import cfg
from data import make_dataloader
from data.datasets.RGBNT100 import RGBNT100
from data.datasets.RGBNT201 import RGBNT201
from data.datasets.msvr310 import MSVR310
from modeling import make_model


DATASET_FACTORY = {"RGBNT100": RGBNT100, "RGBNT201": RGBNT201, "MSVR310": MSVR310}
MODALITY_LABELS = ("RGB", "NIR", "TIR")


def item_paths(item):
    paths = item[0]
    if isinstance(paths, (list, tuple)):
        return list(paths)
    return [paths]


def load_font(size, bold=False):
    candidates = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/dejavu/DejaVuSans.ttf",
    ]
    for path in candidates:
        if os.path.exists(path):
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def center_text(draw, box, text, font, fill=(0, 0, 0)):
    x1, y1, x2, y2 = box
    bbox = draw.textbbox((0, 0), text, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    draw.text((x1 + (x2 - x1 - tw) / 2, y1 + (y2 - y1 - th) / 2), text, font=font, fill=fill)


def draw_tile(canvas, path, x, y, image_size, border_color, header_lines, fonts):
    draw = ImageDraw.Draw(canvas)
    image_w, image_h = image_size
    header_h = 46
    center_text(draw, (x, y, x + image_w, y + 18), header_lines[0], fonts["label"])
    center_text(draw, (x, y + 19, x + image_w, y + header_h), header_lines[1], fonts["label"])
    try:
        image = Image.open(path).convert("RGB").resize(image_size)
    except Exception:
        image = Image.new("RGB", image_size, (235, 235, 235))
        d = ImageDraw.Draw(image)
        center_text(d, (0, 0, image_w, image_h), "missing", fonts["label"], (160, 0, 0))
    canvas.paste(image, (x, y + header_h))
    draw.rectangle(
        [x, y + header_h, x + image_w - 1, y + header_h + image_h - 1],
        outline=border_color,
        width=4,
    )


def build_cfg(config_file, opts):
    cfg.defrost()
    cfg.merge_from_file(config_file)
    cfg.merge_from_list(opts)
    cfg.freeze()


def load_weights(model, weight_path):
    ckpt = torch.load(weight_path, map_location="cpu")
    if isinstance(ckpt, dict) and "state_dict" in ckpt:
        ckpt = ckpt["state_dict"]
    model_dict = model.state_dict()
    clean = {}
    skipped = 0
    for key, value in ckpt.items():
        model_key = key[7:] if key.startswith("module.") else key
        if model_key in model_dict and model_dict[model_key].shape == value.shape:
            clean[model_key] = value
        else:
            skipped += 1
    model_dict.update(clean)
    model.load_state_dict(model_dict)
    print(f"Loaded {len(clean)}, skipped {skipped}")


def extract_features(model, val_loader, use_text, device):
    feats, pids, camids = [], [], []
    model.eval()
    with torch.no_grad():
        for batch in val_loader:
            if use_text:
                img, pid, camid, camids_batch, viewid, img_paths, text_features = batch
                text_features = {k: v.to(device) for k, v in text_features.items()}
            else:
                img, pid, camid, camids_batch, viewid, img_paths = batch
                text_features = None
            img = {k: v.to(device) for k, v in img.items()}
            feat = model(
                img,
                cam_label=camids_batch.to(device),
                view_label=viewid.to(device),
                text_features=text_features,
            )
            feats.append(F.normalize(feat, dim=1).cpu())
            pids.extend(int(x) for x in pid)
            camids.extend(int(x) for x in camid)
    return torch.cat(feats, 0).numpy(), np.array(pids), np.array(camids)


def select_queries(dist, q_pids, q_cams, g_pids, g_cams, num_query, n_query, topk):
    selected = []
    for qi in range(num_query):
        order = np.argsort(dist[qi])
        filtered = [j for j in order if not (g_pids[j] == q_pids[qi] and g_cams[j] == q_cams[qi])]
        top = filtered[:topk]
        if any(g_pids[j] == q_pids[qi] for j in top):
            selected.append((qi, top))
        if len(selected) >= n_query:
            break
    if len(selected) < n_query:
        picked = {qi for qi, _ in selected}
        for qi in range(num_query):
            if qi in picked:
                continue
            order = np.argsort(dist[qi])
            filtered = [j for j in order if not (g_pids[j] == q_pids[qi] and g_cams[j] == q_cams[qi])]
            selected.append((qi, filtered[:topk]))
            if len(selected) >= n_query:
                break
    return selected


def render_aboutreid_style(out_path, q_record, g_records, q_pid, g_pids, title, topk=10):
    q_paths = item_paths(q_record)
    rows = len(q_paths)
    row_labels = MODALITY_LABELS[:rows] if rows > 1 else ("RGB",)
    image_size = (138, 274)
    cell_w = 188
    top_h = 64
    row_h = 322
    left = 8
    width = left * 2 + (topk + 1) * cell_w
    height = top_h + rows * row_h + 12
    canvas = Image.new("RGB", (width, height), "white")
    fonts = {
        "title": load_font(24, bold=True),
        "label": load_font(14, bold=True),
    }
    draw = ImageDraw.Draw(canvas)
    center_text(draw, (0, 4, width, 40), title, fonts["title"])
    green = (0, 210, 20)
    red = (255, 35, 25)
    blue = (50, 100, 220)

    for row_idx, q_path in enumerate(q_paths):
        y = top_h + row_idx * row_h
        draw_tile(
            canvas,
            q_path,
            left,
            y,
            image_size,
            blue,
            (f"{row_labels[row_idx]} Query", f"ID: {q_pid:06d}"),
            fonts,
        )
        for rank, g_record in enumerate(g_records[:topk], start=1):
            g_paths = item_paths(g_record)
            g_path = g_paths[row_idx] if row_idx < len(g_paths) else g_paths[0]
            g_pid = int(g_pids[rank - 1])
            border = green if g_pid == q_pid else red
            x = left + rank * cell_w
            draw_tile(canvas, g_path, x, y, image_size, border, (f"Rank {rank}", f"ID: {g_pid:06d}"), fonts)
    canvas.save(out_path)


def make_visuals(name, config_file, weight, opts, out_dir, n_query=12, topk=10):
    print(f"\n=== {name} ===")
    build_cfg(config_file, opts)
    os.makedirs(out_dir, exist_ok=True)
    _, _, val_loader, num_query, num_classes, camera_num, view_num = make_dataloader(cfg)
    dataset_name = cfg.DATASETS.NAMES[0] if isinstance(cfg.DATASETS.NAMES, tuple) else cfg.DATASETS.NAMES
    root_dir = cfg.DATASETS.ROOT_DIR[0] if isinstance(cfg.DATASETS.ROOT_DIR, tuple) else cfg.DATASETS.ROOT_DIR
    dataset = DATASET_FACTORY[dataset_name](root=root_dir, verbose=False)
    records = dataset.query + dataset.gallery

    device = "cuda" if torch.cuda.is_available() else "cpu"
    model = make_model(cfg, num_class=num_classes, camera_num=camera_num, view_num=view_num)
    load_weights(model, weight)
    model.to(device)

    use_text = bool(getattr(cfg.DATASETS, "USE_TEXT_FEATURES", False))
    feats, pids, camids = extract_features(model, val_loader, use_text, device)
    qf, gf = feats[:num_query], feats[num_query:]
    q_pids, g_pids = pids[:num_query], pids[num_query:]
    q_cams, g_cams = camids[:num_query], camids[num_query:]
    q_records, g_records = records[:num_query], records[num_query:]
    dist = 1 - np.matmul(qf, gf.T)
    selected = select_queries(dist, q_pids, q_cams, g_pids, g_cams, num_query, n_query, topk)

    saved = []
    for idx, (qi, top) in enumerate(selected, start=1):
        top_records = [g_records[j] for j in top]
        top_pids = [g_pids[j] for j in top]
        out_path = Path(out_dir) / f"multimodal_ranked_list_{q_pids[qi]:06d}_{idx:02d}_top{topk}_best.png"
        render_aboutreid_style(
            out_path,
            q_records[qi],
            top_records,
            int(q_pids[qi]),
            top_pids,
            "Multi-modal Query and Top-10 Ranked Results",
            topk=topk,
        )
        saved.append(out_path)
        print(f"saved {out_path}")

    with open(Path(out_dir) / "rank_visuals_index.txt", "w", encoding="utf-8") as f:
        f.write(f"{name}\nweight: {weight}\n")
        for path in saved:
            f.write(str(path) + "\n")


def main():
    jobs = [
        dict(
            name="RGBNT100_best_86.32",
            config_file="configs/RGBNT100/MambaPro.yml",
            weight="outputs/rgbnt100_text_tune_86_w003/mambapro_86.32_20260616_200123/MambaProbest.pth",
            opts=[
                "MODEL.USE_TEXT_FUSION",
                "True",
                "MODEL.TEXT_FUSION_WEIGHT",
                "0.03",
                "MODEL.USE_MODAL_GUIDANCE",
                "True",
                "DATASETS.USE_TEXT_FEATURES",
                "True",
                "DATASETS.TEXT_FEAT_DIR",
                "/autodl-fs/data/AboutReid/data/datasets/RGBNT100/rgbir/text",
            ],
            out_dir="outputs/rank_visuals_aboutreid_style/rgbnt100_86.32",
        ),
        dict(
            name="RGBNT201_best_80.69",
            config_file="configs/RGBNT201/moe3scale_clip_80.5_replica.yml",
            weight="outputs/rgbnt201_text_tune_w005/mambapro_80.69_20260616_183758/MambaProbest.pth",
            opts=[
                "MODEL.USE_TEXT_FUSION",
                "True",
                "MODEL.TEXT_FUSION_WEIGHT",
                "0.05",
                "MODEL.USE_MODAL_GUIDANCE",
                "True",
                "DATASETS.USE_TEXT_FEATURES",
                "True",
                "DATASETS.TEXT_FEAT_DIR",
                "/autodl-fs/data/AboutReid/data/datasets/RGBNT201/text",
            ],
            out_dir="outputs/rank_visuals_aboutreid_style/rgbnt201_80.69",
        ),
        dict(
            name="MSVR310_best_45.54",
            config_file="configs/MSVR310/MambaPro.yml",
            weight="outputs/msvr310_idea01_idea02_w0005/mambapro_45.54_20260617_155451/MambaProbest.pth",
            opts=[
                "MODEL.USE_MULTI_SCALE_MOE",
                "True",
                "MODEL.MOE_SCALES",
                "[8,16]",
                "MODEL.MOE_EXPERT_HIDDEN_DIM",
                "1024",
                "MODEL.MOE_TEMPERATURE",
                "0.5",
                "MODEL.MOE_BALANCE_LOSS_WEIGHT",
                "0.0",
                "MODEL.MOE_DIVERSITY_LOSS_WEIGHT",
                "0.0",
                "MODEL.MOE_USE_SPARSITY_LOSS",
                "False",
                "MODEL.USE_TEXT_FUSION",
                "True",
                "MODEL.TEXT_FUSION_WEIGHT",
                "0.005",
                "MODEL.USE_MODAL_GUIDANCE",
                "True",
                "DATASETS.USE_TEXT_FEATURES",
                "True",
                "DATASETS.TEXT_FEAT_DIR",
                "/autodl-fs/data/MSVR310/text",
            ],
            out_dir="outputs/rank_visuals_aboutreid_style/msvr310_45.54",
        ),
    ]
    only = os.environ.get("RANK_JOB")
    if only is not None:
        make_visuals(**jobs[int(only)])
    else:
        for job in jobs:
            make_visuals(**job)


if __name__ == "__main__":
    main()
