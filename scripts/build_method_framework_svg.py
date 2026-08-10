from pathlib import Path


W, H = 2200, 1450


def box(x, y, w, h, fill, stroke, text="", sub=None, rx=16, sw=3, cls="label"):
    lines = [
        f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'
    ]
    if text:
        if sub:
            sub_lines = sub if isinstance(sub, list) else [sub]
            block_h = 28 + len(sub_lines) * 26
            title_y = y + (h - block_h) / 2 + 23
            lines.append(f'<text x="{x + w / 2}" y="{title_y}" text-anchor="middle" class="{cls}">{text}</text>')
        else:
            lines.append(f'<text x="{x + w / 2}" y="{y + h / 2 + 8}" text-anchor="middle" class="{cls}">{text}</text>')
    if sub:
        if isinstance(sub, str):
            sub = [sub]
        block_h = 28 + len(sub) * 26
        start = y + (h - block_h) / 2 + 55
        for i, s in enumerate(sub):
            lines.append(f'<text x="{x + w / 2}" y="{start + i * 26}" text-anchor="middle" class="small">{s}</text>')
    return "\n".join(lines)


def arrow(x1, y1, x2, y2, color="#4b5563", dashed=False, cls="arrow"):
    dash = ' stroke-dasharray="10 8"' if dashed else ""
    return f'<path d="M{x1} {y1} L{x2} {y2}" class="{cls}" stroke="{color}"{dash}/>'


def polyline(points, color="#4b5563", dashed=False, cls="arrow"):
    pts = " ".join(f"{x},{y}" for x, y in points)
    dash = ' stroke-dasharray="10 8"' if dashed else ""
    return f'<polyline points="{pts}" class="{cls}" stroke="{color}"{dash}/>'


def t(x, y, text, cls="text", anchor="middle"):
    return f'<text x="{x}" y="{y}" text-anchor="{anchor}" class="{cls}">{text}</text>'


def main():
    parts = [
        f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
<defs>
  <style>
    .title{{font:700 40px Arial,"Noto Sans CJK SC","PingFang SC",sans-serif;fill:#111827}}
    .subtitle{{font:600 24px Arial,"Noto Sans CJK SC","PingFang SC",sans-serif;fill:#374151}}
    .section{{font:700 28px Arial,"Noto Sans CJK SC","PingFang SC",sans-serif;fill:#111827}}
    .label{{font:700 21px Arial,"Noto Sans CJK SC","PingFang SC",sans-serif;fill:#111827}}
    .text{{font:19px Arial,"Noto Sans CJK SC","PingFang SC",sans-serif;fill:#374151}}
    .small{{font:16px Arial,"Noto Sans CJK SC","PingFang SC",sans-serif;fill:#4b5563}}
    .tiny{{font:14px Arial,"Noto Sans CJK SC","PingFang SC",sans-serif;fill:#4b5563}}
    .formula{{font:italic 21px Georgia,"Noto Serif CJK SC",serif;fill:#111827}}
    .arrow{{stroke-width:3.2;fill:none;marker-end:url(#arrow);stroke-linecap:round;stroke-linejoin:round}}
    .plain{{stroke-width:2.2;fill:none;stroke-linecap:round;stroke-linejoin:round}}
    .thin{{stroke-width:2;fill:none;marker-end:url(#arrow);stroke-linecap:round;stroke-linejoin:round}}
  </style>
  <marker id="arrow" markerWidth="13" markerHeight="13" refX="11" refY="4" orient="auto">
    <path d="M0,0 L0,8 L12,4 z" fill="#4b5563"/>
  </marker>
  <linearGradient id="rgbGrad" x1="0" x2="1">
    <stop offset="0" stop-color="#ef4444"/>
    <stop offset="0.48" stop-color="#22c55e"/>
    <stop offset="1" stop-color="#3b82f6"/>
  </linearGradient>
  <linearGradient id="tirGrad" x1="0" x2="1">
    <stop offset="0" stop-color="#4c1d95"/>
    <stop offset="0.5" stop-color="#f97316"/>
    <stop offset="1" stop-color="#fde047"/>
  </linearGradient>
</defs>
<rect width="{W}" height="{H}" fill="#ffffff"/>
<rect x="28" y="28" width="{W-56}" height="{H-56}" rx="18" fill="#ffffff" stroke="#111827" stroke-width="2.4"/>
''',
        t(W / 2, 82, "Proposed Framework for RGB-NIR-TIR Multi-modal Person Re-identification", "title"),
        t(W / 2, 118, "整体结构图：MambaPro 基线 + IDEA01 多尺度动态专家增强 + IDEA02 文本语义引导", "subtitle"),
    ]

    # Top: overall pipeline.
    parts += [
        '<rect x="70" y="155" width="2060" height="455" rx="18" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5"/>',
        t(105, 198, "(a) Overall Pipeline", "section", "start"),
        box(105, 245, 150, 75, "url(#rgbGrad)", "#334155", "RGB Image", rx=10),
        box(105, 348, 150, 75, "#d1d5db", "#334155", "NIR Image", rx=10),
        box(105, 451, 150, 75, "url(#tirGrad)", "#334155", "TIR Image", rx=10),
        arrow(255, 282, 335, 282),
        arrow(255, 385, 335, 385),
        arrow(255, 488, 335, 488),
        box(335, 250, 260, 280, "#dbeafe", "#2563eb", "Shared Visual Encoder", ["CLIP ViT-B/16", "CLS token + patch tokens"], rx=14),
        arrow(595, 390, 690, 390),
        box(690, 205, 390, 350, "#fff7ed", "#ea580c", "", rx=16, sw=4),
        t(885, 248, "IDEA01", "label"),
        t(885, 281, "multi-scale dynamic expert enhancement", "small"),
        box(735, 335, 85, 70, "#fed7aa", "#f97316", "4", ["local"], rx=9),
        box(840, 335, 85, 70, "#fde68a", "#d97706", "8", ["regional"], rx=9),
        box(945, 335, 85, 70, "#fef9c3", "#ca8a04", "16", ["global"], rx=9),
        arrow(1080, 390, 1160, 390),
        box(1160, 250, 285, 280, "#ecfdf5", "#16a34a", "MambaPro Fusion", ["AAM / Mamba aggregation", "cross-modal interaction"], rx=14),
        arrow(1445, 390, 1535, 390),
        box(1535, 250, 265, 280, "#eef2ff", "#4f46e5", "IDEA02", ["text semantic guidance", "modality-aware correction"], rx=14, sw=4),
        arrow(1800, 390, 1885, 390),
        box(1885, 250, 205, 280, "#f0fdf4", "#15803d", "ReID Head", ["BNNeck", "ID + Triplet loss", "Top-k retrieval"], rx=14),
    ]

    # Text branch into IDEA02.
    parts += [
        box(1230, 165, 240, 60, "#fdf2f8", "#db2777", "Text Descriptions", ["RGB / NIR / TIR"], rx=10),
        arrow(1470, 195, 1555, 235, "#db2777"),
        box(1515, 165, 250, 60, "#f5f3ff", "#7c3aed", "CLIP Text Encoder", ["offline 512-d features"], rx=10),
        arrow(1640, 225, 1640, 250, "#7c3aed"),
        polyline([(690, 555), (690, 585), (1885, 585), (1885, 530)], "#64748b", True),
        t(1255, 580, "enhanced visual feature is forwarded to recognition objective and retrieval evaluation", "tiny"),
    ]

    # Middle: IDEA01 detail.
    parts += [
        '<rect x="70" y="650" width="1000" height="520" rx="18" fill="#fffbeb" stroke="#f59e0b" stroke-width="2.8"/>',
        t(105, 694, "(b) IDEA01: Multi-scale Dynamic Expert Module", "section", "start"),
        box(115, 760, 170, 110, "#ffffff", "#64748b", "Patch Tokens", ["B x N x C"], rx=12),
        arrow(285, 815, 350, 815),
        box(350, 715, 180, 80, "#fed7aa", "#ea580c", "Window 4", ["fine texture"], rx=10),
        box(350, 815, 180, 80, "#fde68a", "#d97706", "Window 8", ["part structure"], rx=10),
        box(350, 915, 180, 80, "#fef3c7", "#ca8a04", "Window 16", ["global context"], rx=10),
        arrow(530, 755, 610, 765, "#ea580c"),
        arrow(530, 855, 610, 855, "#d97706"),
        arrow(530, 955, 610, 945, "#ca8a04"),
        box(610, 710, 175, 80, "#fce7f3", "#db2777", "Expert E1", ["MLP / Conv"], rx=10),
        box(610, 815, 175, 80, "#fce7f3", "#db2777", "Expert E2", ["MLP / Conv"], rx=10),
        box(610, 920, 175, 80, "#fce7f3", "#db2777", "Expert E3", ["MLP / Conv"], rx=10),
        arrow(785, 750, 855, 815, "#db2777"),
        arrow(785, 855, 855, 855, "#db2777"),
        arrow(785, 960, 855, 895, "#db2777"),
        box(855, 775, 170, 160, "#ede9fe", "#7c3aed", "Gating", ["MLP + softmax", "w1, w2, w3"], rx=12),
        t(505, 1055, "Fms = Σ wi · Ei(Fi)", "formula"),
        t(505, 1092, "根据样本内容自适应选择局部、区域、全局尺度", "small"),
        polyline([(200, 870), (200, 1120), (895, 1120), (895, 935)], "#64748b", True),
        t(610, 1142, "residual connection: Fenh = Fcls + αFms", "formula"),
    ]

    # Middle: IDEA02 detail.
    parts += [
        '<rect x="1130" y="650" width="1000" height="520" rx="18" fill="#fdf2f8" stroke="#db2777" stroke-width="2.8"/>',
        t(1165, 694, "(c) IDEA02: Modality-aware Text Semantic Guidance", "section", "start"),
        box(1175, 730, 250, 82, "#fee2e2", "#ef4444", "RGB Prompt", ["color, clothing, texture"], rx=10),
        box(1175, 830, 250, 82, "#e5e7eb", "#6b7280", "NIR Prompt", ["gray structure, reflection"], rx=10),
        box(1175, 930, 250, 82, "#ffedd5", "#f97316", "TIR Prompt", ["thermal shape, heat region"], rx=10),
        arrow(1425, 771, 1505, 840, "#db2777"),
        arrow(1425, 871, 1505, 871, "#db2777"),
        arrow(1425, 971, 1505, 902, "#db2777"),
        box(1505, 795, 245, 150, "#f5f3ff", "#7c3aed", "CLIP Text Encoder", ["offline text features", "shared semantic space"], rx=12),
        arrow(1750, 870, 1825, 870, "#7c3aed"),
        box(1825, 765, 245, 95, "#ecfdf5", "#16a34a", "Training: CMTF", ["cross-modal text fusion"], rx=10),
        box(1825, 905, 245, 95, "#eff6ff", "#2563eb", "Inference: IMSG", ["intra-modal semantic guide"], rx=10),
        t(1620, 1048, "CMTF: text-guided residual modulation after modal fusion", "small"),
        t(1620, 1082, "IMSG: RGB/NIR/TIR text guides its corresponding visual branch", "small"),
        t(1620, 1120, "目的：缓解模态退化，增强跨模态语义一致性", "small"),
    ]

    # Bottom: training and inference.
    parts += [
        '<rect x="70" y="1210" width="2060" height="180" rx="18" fill="#f0fdf4" stroke="#22c55e" stroke-width="2.5"/>',
        t(105, 1252, "(d) Training Objective and Retrieval Output", "section", "start"),
        box(165, 1272, 260, 88, "#ffffff", "#16a34a", "Enhanced Embedding", ["Ffinal"], rx=10),
        arrow(425, 1315, 515, 1315, "#16a34a"),
        box(515, 1272, 310, 88, "#ffffff", "#16a34a", "Supervised Learning", ["ID loss + triplet loss", "optional MoE regularization"], rx=10),
        arrow(825, 1315, 915, 1315, "#16a34a"),
        box(915, 1272, 300, 88, "#ffffff", "#16a34a", "Feature Database", ["query / gallery descriptors"], rx=10),
        arrow(1215, 1315, 1305, 1315, "#16a34a"),
        box(1305, 1272, 295, 88, "#ffffff", "#16a34a", "Similarity Ranking", ["cosine distance"], rx=10),
        arrow(1600, 1315, 1690, 1315, "#16a34a"),
        box(1690, 1272, 340, 88, "#ffffff", "#16a34a", "Evaluation", ["mAP, Rank-1, Rank-5, Rank-10"], rx=10),
        t(W / 2, 1410, "图注建议：整体框架首先通过共享 CLIP 视觉编码器提取三模态视觉 token，随后 IDEA01 建模多尺度视觉线索，IDEA02 引入文本语义先验完成模态引导，最终获得用于跨模态检索的判别性表示。", "tiny"),
        "</svg>",
    ]

    out = Path("method_framework_detailed.svg")
    out.write_text("\n".join(parts), encoding="utf-8")
    print(out.resolve())


if __name__ == "__main__":
    main()
