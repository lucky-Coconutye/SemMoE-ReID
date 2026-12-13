# -*- coding: utf-8 -*-
"""
Figure 3-2: Paired comparison of per-run peak validation mAP vs fixed epoch-60 mAP
across 12 same-seed (SEED=42) archived three-scale MS-MoE runs on RGBNT201.

Data provenance:
  Dynamically parses the 12 raw archived validation logs referenced in
  experiment_registry/experiments.csv and cross-verifies every metric against
  the registry before plotting.
"""

from __future__ import annotations

import re
import sys
from pathlib import Path
from typing import Dict, List, Tuple

import matplotlib as mpl
mpl.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.lines import Line2D
import numpy as np
import pandas as pd


# ---------------------------------------------------------------------------
# 1. Publication typography & vector export defaults (nature-figure contract)
# ---------------------------------------------------------------------------
mpl.rcParams.update({
    "font.family": "sans-serif",
    "font.sans-serif": ["Microsoft YaHei", "DengXian", "SimHei", "Arial", "DejaVu Sans"],
    "axes.unicode_minus": False,
    "svg.fonttype": "none",      # Keep text editable in SVG
    "pdf.fonttype": 42,          # Embed editable TrueType fonts in PDF
    "ps.fonttype": 42,
    "font.size": 8.0,
    "axes.titlesize": 9.0,
    "axes.labelsize": 8.5,
    "xtick.labelsize": 7.5,
    "ytick.labelsize": 7.5,
    "legend.fontsize": 7.3,
    "axes.spines.right": False,
    "axes.spines.top": False,
    "axes.linewidth": 0.8,
    "xtick.major.width": 0.75,
    "ytick.major.width": 0.75,
    "xtick.major.size": 3.2,
    "ytick.major.size": 3.0,
    "legend.frameon": False,
    "figure.facecolor": "white",
    "axes.facecolor": "white",
})

# Restrained Nature-inspired colorblind-safe palette
COLORS = {
    "oct_main": "#0F4D92",       # Batch 1 (Oct, n=3): deep academic blue
    "oct_tint": "#EDF3FA",       # Batch 1 summary band
    "oct_line": "#6C9BD2",       # Batch 1 connector
    "dec_main": "#C85A32",       # Batch 2 (Dec, n=9): warm terracotta orange
    "dec_tint": "#FCF1EC",       # Batch 2 summary band
    "dec_line": "#E59D7E",       # Batch 2 connector
    "alert": "#B62B2B",          # Max-drop highlight (-2.0 pp)
    "ref_gray": "#5F6B7A",       # Public MambaPro reference line (78.9%)
    "neutral_dark": "#272727",
    "neutral_mid": "#64748B",
    "neutral_light": "#D8DEE6",
    "grid": "#ECEFF4",
    "card_bg": "#F8FAFC",
    "card_edge": "#CBD5E1",
}

PAPER_REF_MAP = 78.9  # Public MambaPro paper reported RGBNT201 mAP (%)


def fmt_minus(val: float, decimals: int = 1) -> str:
    """Format a non-positive delta cleanly with a typographic minus sign."""
    if abs(val) < 1e-9:
        return f"{0.0:.{decimals}f}"
    sign = "\u2212" if val < 0 else "+"
    return f"{sign}{abs(val):.{decimals}f}"


# ---------------------------------------------------------------------------
# 2. Dynamic parsing and cross-verification of the 12 raw archived logs
# ---------------------------------------------------------------------------
def parse_validation_log(log_path: Path) -> Dict[int, float]:
    """Extract {epoch: mAP_percent} from a raw MambaPro training log."""
    epochs: Dict[int, float] = {}
    current_epoch: int | None = None
    ep_pattern = re.compile(r"Validation Results - Epoch:\s*(\d+)")
    map_pattern = re.compile(r"INFO:\s*(?:Current\s+)?mAP:\s*([0-9.]+)%")

    with log_path.open("r", encoding="utf-8", errors="replace") as fh:
        for line in fh:
            m_ep = ep_pattern.search(line)
            if m_ep:
                current_epoch = int(m_ep.group(1))
                continue
            if current_epoch is not None:
                m_map = map_pattern.search(line)
                if m_map:
                    epochs[current_epoch] = float(m_map.group(1))
                    current_epoch = None
    return epochs


def load_verified_replay_data(reports_root: Path) -> pd.DataFrame:
    """Load the 12 seed-42 dynamic 3-scale RGBNT201 runs directly from raw logs."""
    registry_csv = reports_root / "experiment_registry" / "experiments.csv"
    evidence_root = reports_root / "experiment_registry" / "evidence"

    if not registry_csv.exists():
        raise FileNotFoundError(f"Registry CSV not found: {registry_csv}")

    df = pd.read_csv(registry_csv)
    mask = (
        (df["Dataset"] == "RGBNT201")
        & (df["Method Variant"] == "visual MoE / [4,8,16]")
        & (df["Random Seed"] == 42)
        & (df["Experiment Date"].astype(str).str.match(r"^2025-(10-|12-1[12])"))
    )
    sub = df.loc[mask].sort_values("Experiment Date").reset_index(drop=True)

    if len(sub) != 12:
        raise RuntimeError(f"Expected 12 same-seed replay runs, found {len(sub)}")

    records: List[Dict[str, object]] = []
    oct_idx = 0
    dec_idx = 0

    for _, row in sub.iterrows():
        rel_archive = str(row["Best Metric Archive"])
        log_path = evidence_root / rel_archive
        if not log_path.exists():
            raise FileNotFoundError(f"Archived raw log missing: {rel_archive}")

        ep_map = parse_validation_log(log_path)
        if not ep_map or 60 not in ep_map:
            raise RuntimeError(f"Incomplete validation epochs in {log_path.name}")

        # Earliest epoch achieving maximum mAP (consistent with Best checkpoint rule)
        peak_epoch = max(ep_map.keys(), key=lambda ep: (ep_map[ep], -ep))
        peak_map = ep_map[peak_epoch]
        e60_map = ep_map[60]
        delta_pp = round(e60_map - peak_map, 2)

        # Cross-verify parsed log values against the audited registry CSV
        assert abs(peak_map - float(row["Best mAP (%)"])) < 1e-6, (
            f"Peak mAP mismatch: parsed {peak_map} vs CSV {row['Best mAP (%)']}"
        )
        assert peak_epoch == int(row["Best Epoch"]), (
            f"Peak epoch mismatch: parsed {peak_epoch} vs CSV {row['Best Epoch']}"
        )
        assert abs(e60_map - float(row["Final Epoch mAP (%)"])) < 1e-6, (
            f"Epoch-60 mAP mismatch: parsed {e60_map} vs CSV {row['Final Epoch mAP (%)']}"
        )

        is_oct = str(row["Experiment Date"]).startswith("2025-10")
        if is_oct:
            oct_idx += 1
            batch_key = "Batch1"
            batch_label = "第一批次（10月）"
            run_label = f"Oct-{oct_idx}"
        else:
            dec_idx += 1
            batch_key = "Batch2"
            batch_label = "第二批次（12月）"
            run_label = f"Dec-{dec_idx}"

        records.append({
            "run_label": run_label,
            "batch_key": batch_key,
            "batch_label": batch_label,
            "peak_epoch": peak_epoch,
            "peak_map": peak_map,
            "e60_map": e60_map,
            "delta_pp": delta_pp,
            "n_evals": len(ep_map),
        })

    return pd.DataFrame(records)


def compute_and_print_summary(data: pd.DataFrame) -> Dict[str, Dict[str, float]]:
    """Print audit-grade summary statistics to stdout and return structured dict."""
    summary: Dict[str, Dict[str, float]] = {}
    print("=" * 78)
    print("图 3-2 原始归档日志动态解析与核验报告（RGBNT201, SEED=42, 三尺度 MS-MoE）")
    print("=" * 78)
    print(f"{'脱敏编号':<8} {'批次':<14} {'峰值轮':>6} {'峰值 mAP(%)':>12} {'第60轮 mAP(%)':>14} {'峰末差 Δ(pp)':>12}")
    print("-" * 78)
    for _, r in data.iterrows():
        print(
            f"{r['run_label']:<8} {r['batch_label']:<12} "
            f"e{int(r['peak_epoch']):<5d} {r['peak_map']:>10.1f}% "
            f"{r['e60_map']:>12.1f}% {r['delta_pp']:>+11.1f}"
        )
    print("-" * 78)

    for bkey, grp in data.groupby("batch_key", sort=False):
        stats = {
            "n": int(len(grp)),
            "peak_mean": float(grp["peak_map"].mean()),
            "peak_sd": float(grp["peak_map"].std(ddof=1)),
            "peak_min": float(grp["peak_map"].min()),
            "peak_max": float(grp["peak_map"].max()),
            "e60_mean": float(grp["e60_map"].mean()),
            "e60_sd": float(grp["e60_map"].std(ddof=1)),
            "e60_min": float(grp["e60_map"].min()),
            "e60_max": float(grp["e60_map"].max()),
            "delta_mean": float(grp["delta_pp"].mean()),
            "delta_sd": float(grp["delta_pp"].std(ddof=1)),
        }
        summary[bkey] = stats
        bname = grp["batch_label"].iloc[0]
        print(
            f"{bname} (n={stats['n']}): "
            f"峰值轮 {stats['peak_mean']:.2f} ± {stats['peak_sd']:.2f}% "
            f"(范围 {stats['peak_min']:.1f}–{stats['peak_max']:.1f}%) | "
            f"第60轮 {stats['e60_mean']:.2f} ± {stats['e60_sd']:.2f}% | "
            f"平均回落 {stats['delta_mean']:+.2f} ± {stats['delta_sd']:.2f} pp"
        )

    n_drop = int((data["delta_pp"] < 0).sum())
    max_drop_row = data.loc[data["delta_pp"].idxmin()]
    summary["overall"] = {
        "n": int(len(data)),
        "n_drop": n_drop,
        "max_drop_pp": float(max_drop_row["delta_pp"]),
        "max_drop_run": str(max_drop_row["run_label"]),
        "max_drop_peak_ep": int(max_drop_row["peak_epoch"]),
        "max_drop_peak": float(max_drop_row["peak_map"]),
        "max_drop_e60": float(max_drop_row["e60_map"]),
    }
    print(
        f"汇总 (n={len(data)}): {n_drop}/{len(data)} 次末轮低于峰值轮 | "
        f"最大回落 {max_drop_row['delta_pp']:+.1f} pp "
        f"({max_drop_row['run_label']}, e{int(max_drop_row['peak_epoch'])} "
        f"{max_drop_row['peak_map']:.1f}% -> e60 {max_drop_row['e60_map']:.1f}%)"
    )
    print("=" * 78)

    # Hard assertions against audited thesis statistics
    assert abs(summary["Batch1"]["peak_mean"] - 80.40) < 0.01
    assert abs(summary["Batch1"]["peak_sd"] - 0.26) < 0.01
    assert abs(summary["Batch1"]["e60_mean"] - 79.70) < 0.01
    assert abs(summary["Batch1"]["e60_sd"] - 0.30) < 0.01
    assert abs(summary["Batch2"]["peak_mean"] - 79.23) < 0.01
    assert abs(summary["Batch2"]["peak_sd"] - 0.87) < 0.01
    assert abs(summary["Batch2"]["e60_mean"] - 78.73) < 0.01
    assert abs(summary["Batch2"]["e60_sd"] - 1.10) < 0.01
    assert n_drop == 11
    assert abs(summary["overall"]["max_drop_pp"] - (-2.0)) < 1e-6

    return summary


# ---------------------------------------------------------------------------
# 3. Publication-grade two-panel figure construction
# ---------------------------------------------------------------------------
def build_figure(
    data: pd.DataFrame,
    summary: Dict[str, Dict[str, float]],
    out_dir: Path,
) -> Tuple[plt.Figure, Path, Path, Path]:
    """Create the two-panel paired dumbbell + delta-drop figure."""
    oct_df = data[data["batch_key"] == "Batch1"].reset_index(drop=True)
    dec_df = data[data["batch_key"] == "Batch2"].reset_index(drop=True)

    # Row layout built bottom-up so Batch 1 sits at top
    row_specs: List[Dict[str, object]] = []
    y = 0.0

    # Batch 2 summary at y = 0.0
    row_specs.append({"kind": "summary", "batch": "Batch2", "y": y, "label": "批次二均值 (n=9)"})
    y += 1.05
    for idx in range(len(dec_df) - 1, -1, -1):
        r = dec_df.iloc[idx]
        row_specs.append({
            "kind": "run",
            "batch": "Batch2",
            "y": y,
            "label": f"{r['run_label']} (峰 e{int(r['peak_epoch'])})",
            "row": r,
        })
        y += 0.90

    divider_y = y + 0.14
    y += 1.00

    # Batch 1 summary
    oct_summary_y = y
    row_specs.append({"kind": "summary", "batch": "Batch1", "y": y, "label": "批次一均值 (n=3)"})
    y += 1.05
    for idx in range(len(oct_df) - 1, -1, -1):
        r = oct_df.iloc[idx]
        row_specs.append({
            "kind": "run",
            "batch": "Batch1",
            "y": y,
            "label": f"{r['run_label']} (峰 e{int(r['peak_epoch'])})",
            "row": r,
        })
        y += 0.90

    y_top = y - 0.05
    y_bottom = -0.82

    # Figure size: 180 mm x 118 mm (Nature double-column compatible, crisp A4 thesis fit)
    fig_w_in = 180.0 / 25.4
    fig_h_in = 118.0 / 25.4
    fig = plt.figure(figsize=(fig_w_in, fig_h_in), dpi=300)

    gs = fig.add_gridspec(
        nrows=1,
        ncols=2,
        width_ratios=[1.88, 1.0],
        left=0.142,
        right=0.975,
        bottom=0.112,
        top=0.835,
        wspace=0.068,
    )
    ax_a = fig.add_subplot(gs[0, 0])
    ax_b = fig.add_subplot(gs[0, 1], sharey=ax_a)

    # Panel limits & explicit round ticks
    # Left limit 75.75 gives clean whitespace for the summary card strictly left of x=78.9%
    ax_a.set_xlim(75.75, 81.85)
    ax_a.set_xticks([76, 77, 78, 79, 80, 81])
    ax_a.set_ylim(y_bottom, y_top)

    ax_b.set_xlim(-2.68, 0.56)
    ax_b.set_xticks([-2.5, -2.0, -1.5, -1.0, -0.5, 0.0])
    ax_b.set_xticklabels(["\u22122.5", "\u22122.0", "\u22121.5", "\u22121.0", "\u22120.5", "0.0"])

    # Subtle vertical grid lines
    ax_a.xaxis.grid(True, linestyle=":", linewidth=0.6, color=COLORS["grid"], zorder=0)
    ax_b.xaxis.grid(True, linestyle=":", linewidth=0.6, color=COLORS["grid"], zorder=0)
    ax_a.set_axisbelow(True)
    ax_b.set_axisbelow(True)

    # Shaded background bands for the two batch summary rows across both panels
    for spec in row_specs:
        if spec["kind"] == "summary":
            tint = COLORS["oct_tint"] if spec["batch"] == "Batch1" else COLORS["dec_tint"]
            for ax in (ax_a, ax_b):
                ax.axhspan(
                    float(spec["y"]) - 0.42,
                    float(spec["y"]) + 0.42,
                    color=tint,
                    zorder=0.5,
                    lw=0,
                )

    # Horizontal dashed batch divider across both panels
    for ax in (ax_a, ax_b):
        ax.axhline(divider_y, color=COLORS["neutral_light"], linestyle="--", linewidth=0.85, zorder=1)

    # Reference vertical line at 78.9% in Panel a (public MambaPro paper)
    ax_a.axvline(
        PAPER_REF_MAP,
        color=COLORS["ref_gray"],
        linestyle=(0, (4, 3)),
        linewidth=1.0,
        zorder=1.5,
    )
    ax_a.text(
        PAPER_REF_MAP + 0.07,
        y_top - 0.10,
        "原论文 78.9%",
        fontsize=6.6,
        color=COLORS["ref_gray"],
        ha="left",
        va="top",
        zorder=5,
    )

    # Zero-drop reference axis in Panel b
    ax_b.axvline(0.0, color=COLORS["neutral_dark"], linestyle="-", linewidth=0.85, zorder=1.5)

    # Batch section header micro-labels on far right of Panel a (clear whitespace)
    oct_top_y = max(float(s["y"]) for s in row_specs if s["batch"] == "Batch1")
    ax_a.text(
        81.75,
        oct_top_y + 0.34,
        "第一批次 · 10月 (n=3)",
        fontsize=6.9,
        fontweight="bold",
        color=COLORS["oct_main"],
        ha="right",
        va="bottom",
    )
    ax_a.text(
        81.75,
        divider_y - 0.18,
        "第二批次 · 12月 (n=9)",
        fontsize=6.9,
        fontweight="bold",
        color=COLORS["dec_main"],
        ha="right",
        va="top",
    )

    # Plot individual runs and batch summary rows
    max_drop_y = None
    no_drop_y = None
    max_peak_y = None
    max_peak_val = float(data["peak_map"].max())

    for spec in row_specs:
        y_val = float(spec["y"])
        batch = str(spec["batch"])
        c_main = COLORS["oct_main"] if batch == "Batch1" else COLORS["dec_main"]
        c_line = COLORS["oct_line"] if batch == "Batch1" else COLORS["dec_line"]

        if spec["kind"] == "run":
            r = spec["row"]
            peak = float(r["peak_map"])
            e60 = float(r["e60_map"])
            delta = float(r["delta_pp"])
            is_max_drop = abs(delta - (-2.0)) < 1e-6
            is_zero_drop = abs(delta) < 1e-6
            is_max_peak = abs(peak - max_peak_val) < 1e-6

            if is_max_drop:
                max_drop_y = y_val
            if is_zero_drop:
                no_drop_y = y_val
            if is_max_peak:
                max_peak_y = y_val

            # Subtle horizontal guide line per run
            ax_a.axhline(y_val, color="#F3F5F8", linewidth=0.55, zorder=0.3)
            ax_b.axhline(y_val, color="#F3F5F8", linewidth=0.55, zorder=0.3)

            # Panel a: Paired dumbbell with directional arrow from Peak -> Epoch 60
            conn_color = COLORS["alert"] if is_max_drop else c_line
            conn_lw = 2.0 if is_max_drop else 1.45

            if not is_zero_drop:
                ax_a.plot([e60, peak], [y_val, y_val], color=conn_color, linewidth=conn_lw, zorder=2.5)
                if (peak - e60) >= 0.35:
                    ax_a.annotate(
                        "",
                        xy=(e60 + 0.08, y_val),
                        xytext=(peak - 0.08, y_val),
                        arrowprops=dict(
                            arrowstyle="-|>",
                            color=conn_color,
                            lw=conn_lw,
                            mutation_scale=7.5,
                            shrinkA=0,
                            shrinkB=0,
                        ),
                        zorder=2.6,
                    )

            point_color = COLORS["alert"] if is_max_drop else c_main

            # Peak marker: filled circle (larger halo when peak == e60 so coincidence is unmistakable)
            ax_a.scatter(
                [peak],
                [y_val],
                s=52 if is_zero_drop else (34 if is_max_drop else 28),
                color=point_color,
                edgecolors="white",
                linewidths=0.55,
                marker="o",
                zorder=4.0,
            )

            # Fixed epoch-60 marker: white-filled diamond with colored edge
            ax_a.scatter(
                [e60],
                [y_val],
                s=15 if is_zero_drop else (32 if is_max_drop else 26),
                facecolors="white",
                edgecolors=point_color,
                linewidths=1.05 if is_zero_drop else (1.35 if is_max_drop else 1.15),
                marker="D",
                zorder=4.5,
            )

            # Panel b: Paired drop ΔmAP horizontal lollipop anchored at 0
            b_color = COLORS["alert"] if is_max_drop else c_main
            if is_zero_drop:
                ax_b.scatter(
                    [0.0],
                    [y_val],
                    s=44,
                    color=b_color,
                    edgecolors="white",
                    linewidths=0.5,
                    marker="o",
                    zorder=4.0,
                )
                ax_b.scatter(
                    [0.0],
                    [y_val],
                    s=13,
                    facecolors="white",
                    edgecolors=b_color,
                    linewidths=0.95,
                    marker="D",
                    zorder=4.5,
                )
                ax_b.text(
                    0.15,
                    y_val,
                    "0.0",
                    fontsize=6.9,
                    color=COLORS["neutral_mid"],
                    ha="left",
                    va="center",
                )
            else:
                ax_b.plot(
                    [0.0, delta],
                    [y_val, y_val],
                    color=b_color,
                    linewidth=2.3 if is_max_drop else 1.7,
                    solid_capstyle="butt",
                    zorder=3.0,
                )
                ax_b.scatter(
                    [delta],
                    [y_val],
                    s=28 if is_max_drop else 20,
                    color=b_color,
                    edgecolors="white",
                    linewidths=0.4,
                    marker="o",
                    zorder=4.0,
                )
                ax_b.text(
                    delta - 0.09,
                    y_val,
                    fmt_minus(delta, 1),
                    fontsize=7.2 if is_max_drop else 6.8,
                    fontweight="bold" if is_max_drop else "normal",
                    color=COLORS["alert"] if is_max_drop else COLORS["neutral_dark"],
                    ha="right",
                    va="center",
                )

        else:
            # Summary row: Mean ± SD (sample SD, ddof=1)
            st = summary[batch]
            dy = 0.14  # Clean vertical offset between peak and e60 error bars

            ax_a.errorbar(
                st["peak_mean"],
                y_val + dy,
                xerr=st["peak_sd"],
                fmt="o",
                color=c_main,
                ecolor=c_main,
                elinewidth=1.35,
                capsize=2.4,
                capthick=1.1,
                markersize=5.2,
                markeredgecolor="white",
                markeredgewidth=0.5,
                zorder=4.5,
            )
            ax_a.errorbar(
                st["e60_mean"],
                y_val - dy,
                xerr=st["e60_sd"],
                fmt="D",
                color=c_main,
                markerfacecolor="white",
                markeredgecolor=c_main,
                markeredgewidth=1.25,
                ecolor=c_main,
                elinewidth=1.35,
                capsize=2.4,
                capthick=1.1,
                markersize=4.6,
                zorder=4.5,
            )

            # Panel b: Batch mean ΔmAP ± SD
            ax_b.errorbar(
                st["delta_mean"],
                y_val,
                xerr=st["delta_sd"],
                fmt="s",
                color=c_main,
                ecolor=c_main,
                elinewidth=1.45,
                capsize=2.6,
                capthick=1.15,
                markersize=4.8,
                markeredgecolor="white",
                markeredgewidth=0.5,
                zorder=4.5,
            )
            err_left = st["delta_mean"] - st["delta_sd"]
            ax_b.text(
                err_left - 0.09,
                y_val,
                f"{fmt_minus(st['delta_mean'], 2)}±{st['delta_sd']:.2f}",
                fontsize=6.6,
                fontweight="bold",
                color=c_main,
                ha="right",
                va="center",
            )

    # -----------------------------------------------------------------------
    # 4. High-value annotations placed strictly in open whitespace (zero overlap)
    # -----------------------------------------------------------------------
    # (1) Summary statistics callout box strictly in x in [75.88, ~78.70] and above Batch 1 summary band
    b1 = summary["Batch1"]
    b2 = summary["Batch2"]
    summary_text = (
        "11/12 次运行末轮低于峰值\n"
        f"批次一: {b1['peak_mean']:.2f}±{b1['peak_sd']:.2f}% → {b1['e60_mean']:.2f}±{b1['e60_sd']:.2f}%\n"
        f"批次二: {b2['peak_mean']:.2f}±{b2['peak_sd']:.2f}% → {b2['e60_mean']:.2f}±{b2['e60_sd']:.2f}%\n"
        "注: 均值±SD (同种子描述统计)"
    )
    ax_a.text(
        75.90,
        oct_summary_y + 0.56,
        summary_text,
        fontsize=6.35,
        color=COLORS["neutral_dark"],
        ha="left",
        va="bottom",
        linespacing=1.36,
        bbox=dict(
            boxstyle="round,pad=0.35",
            facecolor=COLORS["card_bg"],
            edgecolor=COLORS["card_edge"],
            linewidth=0.75,
        ),
        zorder=5.5,
    )

    # (2) Direct callout for maximum drop (Dec-5: e30 78.7% -> e60 76.7%, -2.0 pp)
    if max_drop_y is not None:
        ax_a.annotate(
            "最大回落 \u22122.0 pp\n(e30: 78.7% → e60: 76.7%)",
            xy=(76.70, max_drop_y - 0.15),
            xytext=(75.92, max_drop_y - 1.52),
            fontsize=6.5,
            fontweight="bold",
            color=COLORS["alert"],
            ha="left",
            va="top",
            linespacing=1.28,
            arrowprops=dict(
                arrowstyle="-|>",
                color=COLORS["alert"],
                lw=0.95,
                connectionstyle="arc3,rad=-0.16",
                shrinkA=2,
                shrinkB=4,
            ),
            zorder=5.5,
        )

    # (3) Subtle direct note on Dec-7 (only non-dropping run, peaks at e60)
    if no_drop_y is not None:
        ax_a.annotate(
            "唯一 e60 达峰 (0.0 pp)",
            xy=(79.52, no_drop_y),
            xytext=(79.92, no_drop_y),
            fontsize=6.4,
            color=COLORS["neutral_mid"],
            ha="left",
            va="center",
            arrowprops=dict(
                arrowstyle="-",
                color=COLORS["neutral_mid"],
                lw=0.7,
                shrinkA=2,
                shrinkB=3,
            ),
            zorder=5.0,
        )

    # (4) Subtle direct callout for the verified highest peak (Dec-1: 80.8%)
    if max_peak_y is not None:
        ax_a.text(
            max_peak_val + 0.12,
            max_peak_y,
            f"最高 {max_peak_val:.1f}%",
            fontsize=6.4,
            fontweight="bold",
            color=COLORS["dec_main"],
            ha="left",
            va="center",
            zorder=5.0,
        )

    # Y-axis ticks & labels (only on Panel a; Panel b shares y-axis cleanly)
    yticks = [float(s["y"]) for s in row_specs]
    ylabels = [str(s["label"]) for s in row_specs]
    ax_a.set_yticks(yticks)
    ax_a.set_yticklabels(ylabels)
    for tick_lbl, spec in zip(ax_a.get_yticklabels(), row_specs):
        if spec["kind"] == "summary":
            tick_lbl.set_fontweight("bold")
            tick_lbl.set_color(
                COLORS["oct_main"] if spec["batch"] == "Batch1" else COLORS["dec_main"]
            )
        else:
            tick_lbl.set_color(COLORS["neutral_dark"])

    ax_b.tick_params(axis="y", left=False, labelleft=False)
    ax_b.spines["left"].set_visible(False)

    # X-axis titles
    ax_a.set_xlabel("RGBNT201 验证 mAP (%)", labelpad=5, fontweight="bold", color=COLORS["neutral_dark"])
    ax_b.set_xlabel("峰末轮变化 ΔmAP = 第60轮 \u2212 峰值轮 (pp)", labelpad=5, fontweight="bold", color=COLORS["neutral_dark"])

    # Panel labels (lowercase bold at aligned top-left physical offset)
    for ax, letter, subtitle in [
        (ax_a, "a", "各运行峰值轮与固定第 60 轮 mAP 成对分布"),
        (ax_b, "b", "各运行回落幅度与批次均值"),
    ]:
        ax.text(
            0.0,
            1.022,
            letter,
            transform=ax.transAxes,
            fontsize=9.5,
            fontweight="bold",
            color=COLORS["neutral_dark"],
            ha="left",
            va="bottom",
        )
        ax.text(
            0.042 if ax is ax_a else 0.085,
            1.022,
            subtitle,
            transform=ax.transAxes,
            fontsize=8.2,
            fontweight="bold",
            color=COLORS["neutral_dark"],
            ha="left",
            va="bottom",
        )

    # Shared compact top legend (symmetric 2x3 grid above both panels)
    legend_handles = [
        Line2D([0], [0], marker="o", color="none", markerfacecolor=COLORS["oct_main"],
               markeredgecolor="white", markersize=6.0, label="第一批次峰值轮 (10月)"),
        Line2D([0], [0], marker="D", color="none", markerfacecolor="white",
               markeredgecolor=COLORS["oct_main"], markeredgewidth=1.25, markersize=5.2,
               label="第一批次固定第 60 轮"),
        Line2D([0], [0], marker="o", color="none", markerfacecolor=COLORS["dec_main"],
               markeredgecolor="white", markersize=6.0, label="第二批次峰值轮 (12月)"),
        Line2D([0], [0], marker="D", color="none", markerfacecolor="white",
               markeredgecolor=COLORS["dec_main"], markeredgewidth=1.25, markersize=5.2,
               label="第二批次固定第 60 轮"),
        Line2D([0], [0], color=COLORS["ref_gray"], linestyle=(0, (4, 3)), linewidth=1.1,
               label="MambaPro 原论文参考 (78.9%)"),
        Line2D([0], [0], marker="s", color=COLORS["neutral_mid"], markerfacecolor=COLORS["neutral_mid"],
               markeredgecolor="white", markersize=5.2, linewidth=1.25,
               label="批次均值 ± SD (样本标准差)"),
    ]
    fig.legend(
        handles=legend_handles,
        loc="upper center",
        bbox_to_anchor=(0.545, 0.985),
        ncol=3,
        columnspacing=1.35,
        handletextpad=0.45,
        fontsize=7.25,
        frameon=False,
    )

    # -----------------------------------------------------------------------
    # 5. Mandatory render-time multi-panel alignment gate (nature-figure)
    # -----------------------------------------------------------------------
    out_dir.mkdir(parents=True, exist_ok=True)
    pdf_path = out_dir / "fig3_2_replay_peak_vs_final.pdf"
    png_path = out_dir / "fig3_2_replay_peak_vs_final.png"
    svg_path = out_dir / "fig3_2_replay_peak_vs_final.svg"

    skill_scripts = Path(
        r"C:\Users\LENOVO\.gemini\config\plugins\thesis-writing-suite\skills\nature-figure\scripts"
    )
    if skill_scripts.exists():
        sys.path.insert(0, str(skill_scripts))
        from audit_panel_alignment import require_matplotlib_panel_alignment

        fig.canvas.draw()
        alignment_report = require_matplotlib_panel_alignment(
            fig,
            json_out=out_dir / "fig3_2_replay_peak_vs_final.alignment.json",
            overlay_svg=out_dir / "fig3_2_replay_peak_vs_final.alignment.svg",
            tolerance_pt=1.5,
            gutter_tolerance_pt=1.5,
            require_panel_labels=True,
            strict=True,
        )
        print(f"[QA] Panel alignment gate: {alignment_report.get('verdict', 'UNKNOWN')}")

    # Export vector PDF, vector SVG, and 300-DPI PNG
    fig.savefig(pdf_path, dpi=300)
    fig.savefig(png_path, dpi=300)
    fig.savefig(svg_path)
    plt.close(fig)

    return fig, pdf_path, png_path, svg_path


def main() -> None:
    script_dir = Path(__file__).resolve().parent
    reports_root = script_dir.parents[1]

    data = load_verified_replay_data(reports_root)
    summary = compute_and_print_summary(data)

    # Export anonymized source data CSV for full traceability
    source_csv = script_dir / "fig3_2_replay_source_data.csv"
    data[["run_label", "batch_label", "peak_epoch", "peak_map", "e60_map", "delta_pp"]].to_csv(
        source_csv, index=False, encoding="utf-8-sig"
    )

    _, pdf_path, png_path, svg_path = build_figure(data, summary, script_dir)
    print(f"[OK] Saved PDF : {pdf_path}")
    print(f"[OK] Saved PNG : {png_path}")
    print(f"[OK] Saved SVG : {svg_path}")
    print(f"[OK] Saved Data: {source_csv}")


if __name__ == "__main__":
    main()
