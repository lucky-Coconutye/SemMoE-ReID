#!/usr/bin/env python3
# -*- coding: utf-8 -*-
r"""
High-fidelity Markdown -> hnuthesis LaTeX synchronization script.
Strictly READ-ONLY on E:\SemMoE-ReID-Reports\thesis_draft\chapters\*.md
and E:\SemMoE-ReID-Reports\thesis_draft\figures\fig3_2_replay_source_data.csv.
Writes ONLY inside E:\SemMoE-ReID-Reports\thesis_draft\hnuthesis_build\chapters\.
"""

import csv
import os
import re
from pathlib import Path

ROOT_DRAFT = Path(r"E:\SemMoE-ReID-Reports\thesis_draft")
SRC_CHAPTERS = ROOT_DRAFT / "chapters"
SRC_CSV = ROOT_DRAFT / "figures" / "fig3_2_replay_source_data.csv"
OUT_CHAPTERS = ROOT_DRAFT / "hnuthesis_build" / "chapters"
OUT_CHAPTERS.mkdir(parents=True, exist_ok=True)


# ---------------------------------------------------------------------------
# Inline Markdown -> LaTeX converter (math-safe, code-safe, citation-safe)
# ---------------------------------------------------------------------------

def escape_latex_code(s: str) -> str:
    """Escape text inside \\texttt{...} and insert subtle break points."""
    out = []
    for ch in s:
        if ch == "\\":
            out.append(r"\textbackslash{}")
        elif ch == "_":
            out.append(r"\_\allowbreak{}")
        elif ch == "/":
            out.append(r"/\allowbreak{}")
        elif ch == "%":
            out.append(r"\%")
        elif ch == "&":
            out.append(r"\&")
        elif ch == "#":
            out.append(r"\#")
        elif ch == "$":
            out.append(r"\$")
        elif ch == "{":
            out.append(r"\{")
        elif ch == "}":
            out.append(r"\}")
        elif ch == "~":
            out.append(r"\textasciitilde{}")
        elif ch == "^":
            out.append(r"\textasciicircum{}")
        elif ch == "→":
            out.append(r"$\to$")
        elif ch == "←":
            out.append(r"$\leftarrow$")
        elif ch == "×":
            out.append(r"$\times$")
        elif ch == "−":
            out.append(r"$-$")
        elif ch == "–":
            out.append("--")
        else:
            out.append(ch)
    return "".join(out)


def escape_latex_plain(s: str) -> str:
    """Escape plain prose (outside math and code)."""
    out = []
    for ch in s:
        if ch == "\\":
            out.append(r"\textbackslash{}")
        elif ch == "%":
            out.append(r"\%")
        elif ch == "_":
            out.append(r"\_")
        elif ch == "&":
            out.append(r"\&")
        elif ch == "#":
            out.append(r"\#")
        elif ch == "{":
            out.append(r"\{")
        elif ch == "}":
            out.append(r"\}")
        elif ch == "~":
            out.append(r"\textasciitilde{}")
        elif ch == "^":
            out.append(r"\textasciicircum{}")
        elif ch == "−":
            out.append(r"$-$")
        elif ch == "×":
            out.append(r"$\times$")
        elif ch == "→":
            out.append(r"$\to$")
        elif ch == "←":
            out.append(r"$\leftarrow$")
        elif ch == "∈":
            out.append(r"$\in$")
        elif ch == "Δ":
            out.append(r"$\Delta$")
        elif ch == "τ":
            out.append(r"$\tau$")
        elif ch == "–":
            out.append("--")
        else:
            out.append(ch)
    return "".join(out)


# Token pattern for inline math, inline code, citations, bold, italic
TOKEN_RE = re.compile(
    r"(`[^`]+`)"                       # 1: inline code
    r"|(\$(?!\$)(?:\\.|[^$\\])+\$)"    # 2: inline math
    r"|(\[@[^\]]+\])"                  # 3: pandoc citation
)


def convert_inline(text: str) -> str:
    """Convert inline Markdown (bold, italic, code, math, citations) safely."""
    # First mask code, math, and citations with unique placeholders
    placeholders = []

    def mask_fn(m):
        idx = len(placeholders)
        if m.group(1):
            code = m.group(1)[1:-1]
            placeholders.append(r"\texttt{" + escape_latex_code(code) + "}")
        elif m.group(2):
            math = m.group(2)
            # Inside inline math, replace unicode minus/times if any
            math = math.replace("−", "-").replace("×", r"\times ")
            placeholders.append(math)
        elif m.group(3):
            raw = m.group(3)[2:-1]  # strip [@ and ]
            keys = [k.strip().lstrip("@") for k in re.split(r";\s*", raw) if k.strip()]
            placeholders.append(r"\cite{" + ",".join(keys) + "}")
        return f"\x00PH{idx}\x00"

    masked = TOKEN_RE.sub(mask_fn, text)

    # Escape plain text first (placeholders contain only \x00, P, H, digits)
    # Wait: handle **bold** and *italic* BEFORE escaping? Better: split by **...** and *...*
    def format_emphasis(seg: str) -> str:
        # Handle **bold**
        parts = re.split(r"(\*\*[^*]+?\*\*)", seg)
        res = []
        for p in parts:
            if p.startswith("**") and p.endswith("**") and len(p) > 4:
                inner = p[2:-2]
                res.append(r"\textbf{" + format_italic(inner) + "}")
            else:
                res.append(format_italic(p))
        return "".join(res)

    def format_italic(seg: str) -> str:
        parts = re.split(r"(\*[^*\s][^*]*?\*)", seg)
        res = []
        for p in parts:
            if p.startswith("*") and p.endswith("*") and len(p) > 2:
                inner = p[1:-1]
                res.append(r"\textit{" + escape_latex_plain(inner) + "}")
            else:
                res.append(escape_latex_plain(p))
        return "".join(res)

    converted = format_emphasis(masked)

    # Restore placeholders
    for idx, val in enumerate(placeholders):
        converted = converted.replace(f"\x00PH{idx}\x00", val)

    # Clean redundant space immediately before \cite in Chinese text (natbib super also does \unskip)
    converted = re.sub(r" +(\\cite\{)", r"\1", converted)
    return converted


# ---------------------------------------------------------------------------
# Bespoke table layout metadata (column specs & font size for every table)
# ---------------------------------------------------------------------------

TABLE_SPECS = {
    "2-1": {
        "env": "tabularx",
        "size": r"\footnotesize",
        "colspec": r"Y{1.9cm} Y{1.8cm} Y{2.2cm} Y{1.7cm} Y{1.8cm} L Y{1.8cm}",
        "stretch": "1.15",
    },
    "2-2": {
        "env": "tabularx",
        "size": r"\scriptsize",
        "colspec": r"Y{2.3cm} Y{1.9cm} Y{2.6cm} Y{2.3cm} Y{2.1cm} L",
        "stretch": "1.10",
    },
    "3-1": {
        "env": "tabularx",
        "size": r"\footnotesize",
        "colspec": r"Y{3.0cm} L C{1.1cm} C{2.2cm} C{2.2cm} Y{2.3cm}",
        "stretch": "1.15",
    },
    "3-2": {
        "env": "tabularx",
        "size": r"\small",
        "colspec": r"L C{1.4cm} C{2.9cm} C{2.9cm}",
        "stretch": "1.15",
    },
    "4-1": {
        "env": "tabularx",
        "size": r"\footnotesize",
        "colspec": r"Y{2.8cm} L C{1.0cm} C{2.3cm} C{1.3cm} Y{2.8cm}",
        "stretch": "1.14",
    },
    "4-2": {
        "env": "tabularx",
        "size": r"\footnotesize",
        "colspec": r"L C{1.0cm} C{2.1cm} C{2.1cm} C{2.1cm} C{1.8cm}",
        "stretch": "1.15",
    },
    "5-1": {
        "env": "tabularx",
        "size": r"\footnotesize",
        "colspec": r"Y{2.8cm} Y{1.9cm} Y{2.1cm} Y{2.6cm} L",
        "stretch": "1.14",
    },
    "5-2": {
        "env": "tabularx",
        "size": r"\footnotesize",
        "colspec": r"C{1.1cm} Y{2.8cm} L Y{2.5cm}",
        "stretch": "1.14",
    },
    "5-3": {
        "env": "tabularx",
        "size": r"\footnotesize",
        "colspec": r"Y{4.2cm} C{1.1cm} C{2.1cm} C{2.0cm} L",
        "stretch": "1.15",
    },
}

# Bespoke figure rendering metadata for all 9 main-body figures
FIGURE_SPECS = {
    "1-1": {"type": "drawio", "base": "fig1_1_thesis_framework", "width": r"0.96\textwidth"},
    "2-1": {"type": "drawio", "base": "fig2_1_mambapro_baseline", "width": r"0.96\textwidth"},
    "3-1": {"type": "drawio", "base": "fig3_1_ms_moe_architecture", "width": r"0.98\textwidth"},
    "3-2": {"type": "pdf", "path": "figures/fig3_2_replay_peak_vs_final.pdf", "width": r"0.86\textwidth"},
    "4-1": {"type": "drawio", "base": "fig4_1_semantic_guidance_architecture", "width": r"0.96\textwidth"},
    "4-2": {
        "type": "dual",
        "a_path": "figures/fig4_2a_rgbnt201_000279_top10.png",
        "a_label": r"（a）RGBNT201 行人查询 \texttt{000279}（\texttt{Archive-201-S2Text-005}，Top-10 命中 8/10）",
        "b_path": "figures/fig4_2b_rgbnt100_000598_top10.png",
        "b_label": r"（b）RGBNT100 车辆查询 \texttt{000598}（\texttt{Archive-100-S2Text-003}，Top-10 命中 10/10）",
        "width": r"0.94\textwidth",
    },
    "5-1": {"type": "drawio", "base": "fig5_1_system_architecture", "width": r"0.96\textwidth"},
    "5-2": {"type": "drawio", "base": "fig5_2_interaction_sequence", "width": r"0.96\textwidth"},
    "5-3": {
        "type": "dual",
        "a_path": "figures/fig5_3a_rank5_optimized.png",
        "a_label": r"（a）主视图：身份 \texttt{000258} Top-5 优化结果界面（归档图尺寸 $6408\times 3543$）",
        "b_path": "figures/fig5_3b_rank1_baseline.png",
        "b_label": r"（b）辅助视图：身份 \texttt{000258} Top-1 基线结果界面（归档图尺寸 $3158\times 3543$）",
        "width": r"0.90\textwidth",
    },
}


# ---------------------------------------------------------------------------
# Algorithm 3-1 bespoke publication-grade LaTeX block (algorithm2e)
# ---------------------------------------------------------------------------

ALGORITHM_3_1_TEX = r"""\begin{algorithm}[htbp]
\caption{多尺度混合专家视觉特征增强（MS-MoE）前向传播流程}
\label{alg:3-1}
\small
\KwIn{配对多模态图像 $\{I^{(R)}, I^{(N)}, I^{(T)}\}$，尺度集合 $\mathcal{S}=\{4, 8, 16\}$，温度 $\tau$，固定门标志 $\mathrm{use\_fixed}$}
\KwOut{多模态联合检索表征 $F_{\text{fuse}} \in \mathbb{R}^{B \times 3D}$（训练期同步返回 $F_{\text{ori}}$ 及两路分类得分）}
\For{$m \in \{R, N, T\}$}{
  $X^{(m)} \leftarrow \mathrm{SharedCLIP\_ViT}(I^{(m)}, \mathrm{cv\_embed}, \mathrm{modality}=m)$ \tcp*{形状 $[B, N+1, D]$，$N=128, D=512$}
  $c^{(m)} \leftarrow X^{(m)}_{:, 0, :}$ \tcp*{原始 CLS token：$[B, D]$}
  $\mathbf{x}^{(m)} \leftarrow X^{(m)}_{:, 1:, :}$ \tcp*{一维展平 patch 序列：$[B, N, D]$}
  \For{$k \leftarrow 1$ \KwTo $|\mathcal{S}|$}{
    $s \leftarrow \mathcal{S}[k]$\;
    \eIf{$N \ge s$}{
      $U_s \leftarrow \mathrm{Conv1d}_s(\mathrm{Transpose}(\mathbf{x}^{(m)}))$ \tcp*{kernel=$s$, stride=$s$, padding=0}
      $z_k \leftarrow \mathrm{AdaptiveAvgPool1d}(U_s, 1)$ \tcp*{尺度摘要向量：$[B, D]$}
    }{
      $z_k \leftarrow \mathrm{AdaptiveAvgPool1d}(\mathrm{Transpose}(\mathbf{x}^{(m)}), 1)$ \tcp*{短序列全局均值回退}
    }
    $h_k \leftarrow E_k(z_k)$ \tcp*{尺度专属专家（两层 MLP + 恒等残差）：$[B, D]$}
  }
  \eIf{$\mathrm{use\_fixed}$}{
    $w^{(m)} \leftarrow \mathrm{Expand}(\mathrm{Normalize}(\mathrm{fixed\_weights}), B)$ \tcp*{静态权重对照模式：$[B, |\mathcal{S}|]$}
  }{
    $z_{\text{cat}} \leftarrow \mathrm{Concat}([z_1, \dots, z_{|\mathcal{S}|}], \mathrm{dim}=-1)$ \tcp*{$[B, |\mathcal{S}|D]$}
    $w^{(m)} \leftarrow \mathrm{Softmax}(\mathrm{GatingMLP}(z_{\text{cat}}) / \tau, \mathrm{dim}=-1)$ \tcp*{样本条件密集路由权重}
  }
  $f_{\text{moe}}^{(m)} \leftarrow \Phi_{\text{final}}\!\left(\sum_{k=1}^{|\mathcal{S}|} w_k^{(m)} h_k\right)$ \tcp*{密集加权融合 + Linear-LN-GELU：$[B, D]$}
  $\tilde{c}^{(m)} \leftarrow c^{(m)} + f_{\text{moe}}^{(m)}$ \tcp*{CLS 残差回注：$[B, D]$}
  $\tilde{X}^{(m)} \leftarrow \mathrm{Concat}([\mathrm{Unsqueeze}(\tilde{c}^{(m)}, 1),\, \mathbf{x}^{(m)}], 1)$ \tcp*{原 patch 序列保持无损}
}
$(\hat{\mathbf{x}}^{(R)}, \hat{\mathbf{x}}^{(N)}, \hat{\mathbf{x}}^{(T)}) \leftarrow \mathrm{MM\_SS2D\_Blocks}(\mathbf{x}^{(R)}, \mathbf{x}^{(N)}, \mathbf{x}^{(T)})$ \tcp*{AAM 仅对原 patch 扫描}
\For{$m \in \{R, N, T\}$}{
  $\bar{\hat{x}}^{(m)} \leftarrow \mathrm{Mean}(\hat{\mathbf{x}}^{(m)}, \mathrm{dim}=1)$ \tcp*{扫描后局部均值：$[B, D]$}
  $f_{\text{out}}^{(m)} \leftarrow \mathrm{LinearRed}_m\!\big(\mathrm{LayerNorm}(\mathrm{Concat}([\tilde{c}^{(m)}, \bar{\hat{x}}^{(m)}]))\big)$\;
}
$F_{\text{fuse}} \leftarrow \mathrm{Concat}([f_{\text{out}}^{(R)}, f_{\text{out}}^{(N)}, f_{\text{out}}^{(T)}], \mathrm{dim}=-1)$ \tcp*{最终 1536 维多模态联合表示}
\Return $F_{\text{fuse}}$\;
\end{algorithm}
"""


# ---------------------------------------------------------------------------
# Block renderers
# ---------------------------------------------------------------------------

def split_md_row(line: str):
    """Split a Markdown table row into stripped cell strings."""
    s = line.strip()
    if s.startswith("|"):
        s = s[1:]
    if s.endswith("|"):
        s = s[:-1]
    return [c.strip() for c in s.split("|")]


def render_table(tab_id: str, caption_title: str, rows_md: list, note_md: str) -> str:
    spec = TABLE_SPECS[tab_id]
    headers = split_md_row(rows_md[0])
    # rows_md[1] is alignment separator |---|---|
    body_rows = [split_md_row(r) for r in rows_md[2:]]
    ncols = len(headers)

    header_tex = " & ".join(r"\textbf{" + convert_inline(h) + "}" for h in headers) + r" \\"
    body_lines = []
    for idx, row in enumerate(body_rows):
        # Detect sub-banner rows in Table 4-1 (where cols 1..end are empty)
        if len(row) == ncols and all(c == "" for c in row[1:]):
            if idx > 0:
                body_lines.append(r"\midrule")
            body_lines.append(
                r"\multicolumn{" + str(ncols) + r"}{l}{" + convert_inline(row[0]) + r"} \\"
            )
            body_lines.append(r"\midrule")
        else:
            cells = [convert_inline(c) for c in row]
            # Pad if short
            while len(cells) < ncols:
                cells.append("")
            body_lines.append(" & ".join(cells) + r" \\")

    cap_tex = convert_inline(caption_title)
    note_tex = convert_inline(note_md) if note_md else ""

    if spec["env"] == "longtable":
        lines = [
            r"{%",
            spec["size"],
            r"\renewcommand{\arraystretch}{" + spec["stretch"] + "}",
            r"\setlength{\tabcolsep}{4pt}",
            r"\begin{longtable}{" + spec["colspec"] + "}",
            r"\caption{" + cap_tex + r"}\label{tab:" + tab_id + r"} \\",
            r"\toprule",
            header_tex,
            r"\midrule",
            r"\endfirsthead",
            r"\caption[]{（续表）" + cap_tex + r"} \\",
            r"\toprule",
            header_tex,
            r"\midrule",
            r"\endhead",
            r"\midrule",
            r"\multicolumn{" + str(ncols) + r"}{r}{\footnotesize\itshape 续下页} \\",
            r"\endfoot",
            r"\bottomrule",
            r"\endlastfoot",
        ]
        lines.extend(body_lines)
        lines.append(r"\end{longtable}")
        if note_tex:
            lines.append(r"\hnuTabNote{" + note_tex + "}")
        lines.append(r"}%")
        return "\n".join(lines) + "\n"
    else:
        lines = [
            r"\begin{table}[htbp]",
            r"\centering",
            spec["size"],
            r"\renewcommand{\arraystretch}{" + spec["stretch"] + "}",
            r"\setlength{\tabcolsep}{4pt}",
            r"\caption{" + cap_tex + "}",
            r"\label{tab:" + tab_id + "}",
            r"\begin{tabularx}{\textwidth}{" + spec["colspec"] + "}",
            r"\toprule",
            header_tex,
            r"\midrule",
        ]
        lines.extend(body_lines)
        lines.extend([
            r"\bottomrule",
            r"\end{tabularx}",
        ])
        if note_tex:
            lines.append(r"\hnuTabNote{" + note_tex + "}")
        lines.append(r"\end{table}")
        return "\n".join(lines) + "\n"


def render_figure(fig_id: str, caption_title: str, note_md: str) -> str:
    spec = FIGURE_SPECS[fig_id]
    cap_tex = convert_inline(caption_title)
    note_tex = convert_inline(note_md) if note_md else ""
    lines = [
        r"\begin{figure}[htbp]",
        r"\centering",
    ]
    if spec["type"] == "drawio":
        lines.append(
            r"\hnuDrawioGraphic{" + spec["base"] + "}{" + spec["width"] + "}{图 " + fig_id + " " + cap_tex + "}"
        )
    elif spec["type"] == "pdf":
        lines.append(r"\includegraphics[width=" + spec["width"] + "]{" + spec["path"] + "}")
    elif spec["type"] == "dual":
        lines.extend([
            r"\includegraphics[width=" + spec["width"] + "]{" + spec["a_path"] + r"}\\[4pt]",
            r"{\footnotesize " + spec["a_label"] + r"}\\[8pt]",
            r"\includegraphics[width=" + spec["width"] + "]{" + spec["b_path"] + r"}\\[4pt]",
            r"{\footnotesize " + spec["b_label"] + r"}",
        ])
    lines.append(r"\caption{" + cap_tex + "}")
    lines.append(r"\label{fig:" + fig_id + "}")
    if note_tex:
        lines.append(r"\hnuFigNote{" + note_tex + "}")
    lines.append(r"\end{figure}")
    return "\n".join(lines) + "\n"


def render_equation(eq_lines: list) -> str:
    """Convert a $$ ... $$ block with \\tag{X-Y} into \\begin{equation}\\label{eq:X-Y}."""
    raw = "\n".join(eq_lines).strip()
    m = re.search(r"\\tag\{([^}]+)\}", raw)
    label_str = ""
    if m:
        tag = m.group(1).strip()
        label_str = f"\\label{{eq:{tag}}}"
        raw = re.sub(r"\s*\\tag\{[^}]+\}\s*", "\n", raw).strip()
    raw = raw.replace("−", "-").replace("×", r"\times ")
    # Wrap extra-wide single-line dual equations cleanly
    if "F_{\\text{AAM}}" in raw and "\\qquad" in raw:
        raw = raw.replace(r",\qquad", r",\\")
        raw = raw.replace(r", \qquad", r",\\")
        raw = "\\begin{aligned}\n" + raw + "\n\\end{aligned}"
    return f"\\begin{{equation}}{label_str}\n{raw}\n\\end{{equation}}\n"


# ---------------------------------------------------------------------------
# Abstract converter (ch00_abstract.md -> abstract.tex)
# ---------------------------------------------------------------------------

def convert_abstract():
    src = (SRC_CHAPTERS / "ch00_abstract.md").read_text(encoding="utf-8")
    lines = src.splitlines()
    cn_paras, en_paras = [], []
    cn_kw, en_kw = "", ""
    slot_comments = []
    mode = None

    for line in lines:
        s = line.strip()
        if not s or s == "---":
            continue
        if s.startswith("<!--") and s.endswith("-->"):
            slot_comments.append("% " + s[4:-3].strip())
            continue
        if s == "# 摘要":
            mode = "cn"
            continue
        if s == "# Abstract":
            mode = "en"
            continue
        if s.startswith("**关键词**："):
            cn_kw = s.split("**关键词**：", 1)[1].strip()
            continue
        if s.startswith("**Keywords**:"):
            en_kw = s.split("**Keywords**:", 1)[1].strip()
            continue
        if mode == "cn":
            cn_paras.append(convert_inline(s))
        elif mode == "en":
            en_paras.append(convert_inline(s))

    out = [
        "%!TEX encoding = UTF-8 Unicode",
        "% 自动同步自 thesis_draft/chapters/ch00_abstract.md",
        "",
        "% 中文摘要",
        r"\begin{abstract}",
    ]
    out.append("\n\n".join(cn_paras))
    out.append("")
    out.append(r"\keywords{" + convert_inline(cn_kw) + "}")
    out.append(r"\end{abstract}")
    out.append("")
    out.append("% 英文摘要")
    out.append(r"\begin{enabstract}")
    out.append("\n\n".join(en_paras))
    out.append("")
    out.append(r"\enkeywords{" + convert_inline(en_kw) + "}")
    out.append(r"\end{enabstract}")
    if slot_comments:
        out.append("")
        out.extend(slot_comments)

    (OUT_CHAPTERS / "abstract.tex").write_text("\n".join(out) + "\n", encoding="utf-8")
    print("[OK] abstract.tex")


# ---------------------------------------------------------------------------
# Main body chapter converter (ch01..ch06)
# ---------------------------------------------------------------------------

def convert_chapter(md_name: str, tex_name: str, ch_num: int):
    src = (SRC_CHAPTERS / md_name).read_text(encoding="utf-8")
    lines = src.splitlines()
    n = len(lines)
    i = 0

    out = [
        "%!TEX encoding = UTF-8 Unicode",
        f"% 自动同步自 thesis_draft/chapters/{md_name}",
        "",
    ]

    list_stack = []  # track open 'itemize' or 'enumerate'

    def close_lists():
        while list_stack:
            env = list_stack.pop()
            out.append(f"\\end{{{env}}}")
            out.append("")

    while i < n:
        line = lines[i]
        s = line.strip()

        # Blank line
        if not s:
            i += 1
            continue

        # Horizontal rule
        if s == "---":
            close_lists()
            i += 1
            continue

        # HTML comment: SLOT or figure metadata
        if s.startswith("<!--") and s.endswith("-->"):
            inner = s[4:-3].strip()
            if inner.startswith("SLOT-"):
                close_lists()
                out.append(f"% {inner}")
                out.append("")
            # figure-src / figure-manifest skipped here (handled by figure block below)
            i += 1
            continue

        # Markdown image line ![...](...) (part of figure block, skip raw link)
        if re.match(r"^!\[.*\]\(.*\)$", s):
            i += 1
            continue

        # Headings
        m_h1 = re.match(r"^#\s+第\s*\d+\s*章\s+(.+)$", s)
        if m_h1:
            close_lists()
            title = convert_inline(m_h1.group(1).strip())
            out.append(f"\\chapter{{{title}}}\\label{{ch:{ch_num}}}")
            out.append("")
            i += 1
            continue

        m_h2 = re.match(r"^##\s+(\d+\.\d+)\s+(.+)$", s)
        if m_h2:
            close_lists()
            sec_id = m_h2.group(1).replace(".", "-")
            title = convert_inline(m_h2.group(2).strip())
            out.append(f"\\section{{{title}}}\\label{{sec:{sec_id}}}")
            out.append("")
            i += 1
            continue

        m_h3 = re.match(r"^###\s+(\d+\.\d+\.\d+)\s+(.+)$", s)
        if m_h3:
            close_lists()
            sub_id = m_h3.group(1).replace(".", "-")
            title = convert_inline(m_h3.group(2).strip())
            out.append(f"\\subsection{{{title}}}\\label{{sec:{sub_id}}}")
            out.append("")
            i += 1
            continue

        # Figure caption + note block: **图 X-Y Title** followed by > **图注**：...
        m_fig = re.match(r"^\*\*图\s*(\d+-\d+)\s+(.+)\*\*$", s)
        if m_fig:
            close_lists()
            fig_id = m_fig.group(1)
            fig_title = m_fig.group(2).strip()
            i += 1
            # skip blank lines
            while i < n and not lines[i].strip():
                i += 1
            note_md = ""
            if i < n and lines[i].strip().startswith(">"):
                note_line = lines[i].strip().lstrip(">").strip()
                note_line = re.sub(r"^\*\*图注\*\*[：:]\s*", "", note_line)
                note_md = note_line
                i += 1
            out.append(render_figure(fig_id, fig_title, note_md))
            continue

        # Table caption + pipe table + optional note: **表 X-Y Title**
        m_tab = re.match(r"^\*\*表\s*(\d+-\d+)\s+(.+)\*\*$", s)
        if m_tab:
            close_lists()
            tab_id = m_tab.group(1)
            tab_title = m_tab.group(2).strip()
            i += 1
            while i < n and not lines[i].strip():
                i += 1
            rows_md = []
            while i < n and lines[i].strip().startswith("|"):
                rows_md.append(lines[i].strip())
                i += 1
            while i < n and not lines[i].strip():
                i += 1
            note_md = ""
            if i < n and lines[i].strip().startswith(">"):
                note_line = lines[i].strip().lstrip(">").strip()
                note_line = re.sub(r"^(\*\*注\*\*|注)[：:]\s*", "", note_line)
                note_md = note_line
                i += 1
            out.append(render_table(tab_id, tab_title, rows_md, note_md))
            continue

        # Code fence (Algorithm 3-1 or Ch5 URL template)
        if s.startswith("```"):
            close_lists()
            fence_lines = []
            i += 1
            while i < n and not lines[i].strip().startswith("```"):
                fence_lines.append(lines[i])
                i += 1
            i += 1  # skip closing ```
            joined = "\n".join(fence_lines)
            if "算法 3-1" in joined:
                out.append(ALGORITHM_3_1_TEX)
            else:
                # Single-line URL template in Chapter 5
                escaped_url = escape_latex_code(joined.strip())
                out.append(r"\begin{quote}")
                out.append(r"\small\texttt{" + escaped_url + "}")
                out.append(r"\end{quote}")
                out.append("")
            continue

        # Display equation block $$ ... $$ (may be indented inside enumerate!)
        if s == "$$":
            eq_lines = []
            i += 1
            while i < n and lines[i].strip() != "$$":
                eq_lines.append(lines[i].strip())
                i += 1
            i += 1  # skip closing $$
            out.append(render_equation(eq_lines))
            continue

        # Indented continuation paragraph inside an open list (e.g., ch03 line 108 "   注：...")
        if list_stack and line.startswith("   ") and not re.match(r"^\s*(\d+\.|-)\s+", line):
            out.append(convert_inline(s))
            out.append("")
            i += 1
            continue

        # Unordered list item "- ..."
        m_ul = re.match(r"^-\s+(.+)$", s)
        if m_ul:
            if not list_stack or list_stack[-1] != "itemize":
                close_lists()
                list_stack.append("itemize")
                out.append(r"\begin{itemize}")
            out.append(r"\item " + convert_inline(m_ul.group(1)))
            i += 1
            continue

        # Ordered list item "1. ..."
        m_ol = re.match(r"^(\d+)\.\s+(.+)$", s)
        if m_ol:
            if not list_stack or list_stack[-1] != "enumerate":
                close_lists()
                list_stack.append("enumerate")
                out.append(r"\begin{enumerate}")
            out.append(r"\item " + convert_inline(m_ol.group(2)))
            i += 1
            continue

        # Normal paragraph
        close_lists()
        out.append(convert_inline(s))
        out.append("")
        i += 1

    close_lists()
    (OUT_CHAPTERS / tex_name).write_text("\n".join(out) + "\n", encoding="utf-8")
    print(f"[OK] {tex_name}")


# ---------------------------------------------------------------------------
# Appendix A: Generated directly from fig3_2_replay_source_data.csv
# ---------------------------------------------------------------------------

def generate_appendix_a():
    rows = []
    with SRC_CSV.open("r", encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f)
        for r in reader:
            rows.append(r)

    assert len(rows) == 12, f"Expected 12 rows in replay CSV, got {len(rows)}"

    # Map batch labels to clean blind-safe thesis batch names (aligning with Ch 3.4.3)
    batch_map = {
        "第一批次（10月）": "第一批次",
        "第二批次（12月）": "第二批次",
    }
    alias_map = {
        "Dec-1": "即正文 \\texttt{Archive-MS3-A}",
        "Dec-6": "即正文 \\texttt{Archive-MS3-B}",
        "Dec-7": "即正文 \\texttt{Archive-MS3-C}（末轮即峰值）",
        "Dec-5": "最大峰末轮回落 $-2.0$ pp",
    }

    table_rows = []
    for idx, r in enumerate(rows, 1):
        run_id = r["run_label"].strip()
        batch = batch_map.get(r["batch_label"].strip(), r["batch_label"].strip())
        pk_ep = r["peak_epoch"].strip()
        pk_map = f"{float(r['peak_map']):.1f}"
        e60_map = f"{float(r['e60_map']):.1f}"
        delta = float(r["delta_pp"])
        delta_str = f"${delta:+.1f}$" if delta != 0.0 else "$0.0$"
        remark = alias_map.get(run_id, "同种子归档复跑")
        if idx == 4:
            table_rows.append(r"\midrule")
        table_rows.append(
            f"  {idx} & \\texttt{{{run_id}}} & {batch} & {pk_ep} & {pk_map} & {e60_map} & {delta_str} & {remark} \\\\"
        )

    tex = r"""%!TEX encoding = UTF-8 Unicode
% 附录 A：自动同步自 thesis_draft/figures/fig3_2_replay_source_data.csv

\chapter{RGBNT201 同种子 12 次历史复跑明细与核验表}\label{app:a}

为支撑第 3 章 3.4.3 节关于三尺度动态多尺度混合专家视觉特征增强模块（MS-MoE，$\mathcal{S}=\{4,8,16\}$）选轮敏感性与同种子复跑波动的定量分析，本附录给出全部 12 次记录同一随机种子（\texttt{SEED=42}）历史运行的逐次峰值轮、固定第 60 轮验证 mAP 及峰末轮差值明细（表 A-1），与正文图 3-2 保持逐点一致。所有脱敏归档标识均已隐去本地路径与个人账号信息。

\begin{table}[!htbp]
\centering
\footnotesize
\renewcommand{\arraystretch}{1.05}
\setlength{\tabcolsep}{4pt}
\caption{RGBNT201 三尺度动态 MS-MoE 同种子（\texttt{SEED=42}）12 次历史运行峰值轮与固定第 60 轮明细表}
\label{tab:A-1}
\begin{tabularx}{\textwidth}{C{0.65cm} C{1.15cm} C{1.55cm} C{1.05cm} C{1.45cm} C{1.55cm} C{1.35cm} L}
\toprule
\textbf{序号} & \textbf{标识} & \textbf{归档批次} & \textbf{峰值轮} & \textbf{峰值 mAP} & \textbf{60 轮 mAP} & \textbf{峰末差} & \textbf{正文对应与核验备注} \\
 & & & & \textbf{（\%）} & \textbf{（\%）} & \textbf{（pp）} & \\
\midrule
""" + "\n".join(table_rows) + r"""
\midrule
\multicolumn{8}{p{\dimexpr\textwidth-2\tabcolsep\relax}}{\textbf{分批次统计汇总}：第一批次（3 次）峰值均值 $80.40 \pm 0.26\%$，第 60 轮均值 $79.70 \pm 0.30\%$；第二批次（9 次）峰值均值 $79.23 \pm 0.87\%$，第 60 轮均值 $78.73 \pm 1.10\%$；全部 12 次运行中 11 次末轮低于峰值轮（最大回落 $-2.0$ pp）。} \\
\bottomrule
\end{tabularx}
\hnuTabNote{数据直接汇总自图 3-2 同源核验表（\texttt{fig3\_2\_replay\_source\_data.csv}），所有 mAP 数值均取自对应验证日志同轮原始记录；有效配置均为三尺度 $[4,8,16]$、3 路专家、动态门控（$\tau=0.7$、Top-$k$ 关闭）、批大小 32、$K=8$、初始学习率 $5\times 10^{-4}$、总计 60 轮且每 5 轮验证。本表仅刻画同种子归档运行的选轮回落与残余运行方差，不替代跨随机种子的统计误差区间。}
\end{table}
"""
    (OUT_CHAPTERS / "app_a_replay_table.tex").write_text(tex, encoding="utf-8")
    print("[OK] app_a_replay_table.tex")


# ---------------------------------------------------------------------------
# Appendix B: MSVR310 000002 + t-SNE + EigenCAM qualitative assets
# ---------------------------------------------------------------------------

def generate_appendix_b():
    tex = r"""%!TEX encoding = UTF-8 Unicode
% 附录 B：跨数据集与视觉表征定性辅助材料及口径说明

\chapter{跨数据集与视觉表征定性辅助材料及口径说明}\label{app:b}

本附录集中收录正文第 3 章 3.4.3 节与第 4 章 4.4.2 节引用的三幅定性辅助图件（图 B-1 至图 B-3），并逐一明示其过滤口径、抽样边界与检查点核绑限制，以严格区隔于正文定量主表。

\section{MSVR310 跨场景车辆查询精选 Top-10 定性案例}\label{sec:app-b-1}

如图 B-1 所示，MSVR310 跨场景车辆查询 \texttt{000002}（关联联合配置运行 \texttt{Archive-MSVR-Joint}，双尺度 $[8,16]$ 视觉 MoE 与文本系数 $0.005$）采用三行按模态排版（依次为 RGB、NIR、TIR），前 10 位候选中命中 3 个同身份车辆样本，其余 7 个误排候选具有高度相似的车身轮廓、视角几何与热辐射分布。

\textbf{单列于附录的强制口径说明}：MSVR310 正式训练与验证评估（正文表 4-1 与表 4-2）遵循官方跨场景协议，排除与查询\textbf{同身份且同场景（same PID \& same scene）}的图库样本；而历史可视化图集生成脚本统一执行\textbf{同身份同摄像头（same PID \& same camera）}过滤，且按顺序优先抽取 Top-10 至少含 1 个正例的查询。鉴于过滤口径差异与精选抽样倾向，本图单列于附录仅作跨场景误排外观示意，不得与表 4-2 定量结果直接混比。

\begin{figure}[htbp]
\centering
\includegraphics[width=0.95\textwidth]{figures/appB_1_msvr310_000002_top10.png}
\caption{MSVR310 跨场景车辆查询 \texttt{000002} 精选 Top-10 跨模态检索定性案例}
\label{fig:B-1}
\hnuFigNote{三行依次对应 RGB、NIR 与 TIR 模态，蓝框为查询目标，绿框为同身份正例命中（3/10），红框为异身份误排项（7/10）。历史图集脚本采用同 PID 同 camera 排除，与 MSVR310 正式评估同 PID 同 scene 排除口径不同，单列于此严防混淆。}
\end{figure}

\section{RGBNT201 视觉特征 t-SNE 分布与 EigenCAM 显著性响应定性参考}\label{sec:app-b-2}

为辅助直观理解三尺度视觉表征的嵌入分布与多模态局部激活差异，图 B-2 与图 B-3 分别展示历史归档留存的 RGBNT201 测试集 t-SNE 多视图聚类散点图（覆盖 30 个测试身份）与单样本（\texttt{000299}）跨模态 EigenCAM 显著性热图。

在定性观察层面，图 B-2 显示多数测试身份在特征空间中形成了可辨识的紧凑簇，同时亦存在个别身份受跨视角或低照度外观突变影响而分裂为多个子簇的现象；图 B-3 则直观呈现了 RGB、NIR 与 TIR 三路图像在不同人体区域的激活重心差异。遵循本文证据边界原则，两幅图件对应的历史具体检查点哈希尚待与第 3 章主表逐一核绑，且 t-SNE 受超参与随机投影影响、EigenCAM 缺少反事实干预检验，故两图严格作为定性辅证收录于本附录，不替代受控定量消融。

\begin{figure}[htbp]
\centering
\includegraphics[width=0.88\textwidth]{figures/appB_2_tsne_multiview.png}
\caption{RGBNT201 三尺度视觉特征 t-SNE 多视图聚类分布定性参考图}
\label{fig:B-2}
\hnuFigNote{覆盖 RGBNT201 全部 30 个测试身份，呈现紧凑簇与同类跨视角多簇分裂并存的特征分布形态；属定性辅证，对应历史权重核绑边界尚未闭合，不替代定量主表。}
\end{figure}

\begin{figure}[htbp]
\centering
\includegraphics[width=0.88\textwidth]{figures/appB_3_eigencam_000299.png}
\caption{RGBNT201 单样本（\texttt{000299}）跨模态 EigenCAM 显著性响应定性参考图}
\label{fig:B-3}
\hnuFigNote{对比同一行人样本在可见光（RGB）、近红外（NIR）与热红外（TIR）上的主成分特征响应区域；属单样本定性观察，无反事实干预验证，不作为因果归因证据。}
\end{figure}
"""
    (OUT_CHAPTERS / "app_b_qualitative.tex").write_text(tex, encoding="utf-8")
    print("[OK] app_b_qualitative.tex")


# ---------------------------------------------------------------------------
# Appendix C: EV4 Top-10 404 screenshot + FastAPI alternative prototype summary
# ---------------------------------------------------------------------------

def generate_appendix_c():
    tex = r"""%!TEX encoding = UTF-8 Unicode
% 附录 C：检索可视化系统异常容错实证与备选原型接口摘要

\chapter{检索可视化系统异常容错实证与备选原型接口摘要}\label{app:c}

本附录补充呈现第 5 章 5.4.2 节验收用例 EV4 的缺件 404 容错回退整页实测截图（图 C-1），并汇总代码库中另存但未接入默认启动链路的 FastAPI 备选原型接口（\texttt{backend/main.py}）结构化响应样例，确保正文第 5 章全部工程引用闭合可核查。

\section{Top-10 缺件 404 回退空白占位界面实证}\label{sec:app-c-1}

在主验证快照 Top-10 目录实存 0 个 PNG 的条件下，于无头 Microsoft Edge 158（视口 $1680\times 1024$，禁缓存）中将代表身份 \texttt{000258} 的检索档位切换至 \texttt{Rank-10} 后，后端 \texttt{simple\_server.py} 规范返回 HTTP \texttt{404 Not Found} 及 \texttt{application/json} 错误体；浏览器跨源图像加载触发 \texttt{ERR\_BLOCKED\_BY\_ORB} 并由 Ant Design \texttt{<Image>} 的内联 \texttt{fallback} 渲染空白占位图，且顶部档位下拉框与模型角色按钮保持完整响应（图 C-1）。随后将档位切回 \texttt{Rank-1} 即无刷新恢复正常复合 PNG 显示。

\begin{figure}[htbp]
\centering
\includegraphics[width=0.92\textwidth]{figures/appC_1_rank10_missing.png}
\caption{检索可视化系统身份 \texttt{000258} 切换 Top-10 缺件 404 回退空白占位界面截图}
\label{fig:C-1}
\hnuFigNote{EV4 异常容错与无刷新恢复闭环直接视觉证据（无头 Edge 158，$1680\times 1024$）。右侧结果面板在触发 \texttt{404 JSON} 与 \texttt{ERR\_BLOCKED\_BY\_ORB} 后安全回退至空白占位图，无页面崩溃或裂图；同时亦直观印证第 5 章 5.4.3 节所指出的“缺显式文字缺件提示”改进空间。}
\end{figure}

\section{FastAPI 备选原型接口（\texttt{backend/main.py}）结构化契约摘要}\label{sec:app-c-2}

如第 5 章 5.2.1 节与表 5-1 所述，系统后端除默认零依赖标准库服务（\texttt{simple\_server.py}）外，另静态保存有一套 FastAPI 备选原型（\texttt{backend/main.py}，判定状态为 \texttt{IMPLEMENTED}，非默认启动链路，未纳入本轮 EV1--EV6 运行时验收）。该原型提供结构化检索结果查询接口 \texttt{POST /api/reid\_rank\_query}，依据请求体中的模型编号、滑窗尺寸、融合方式、MoE 开关、查询模态与目标 ID 拼接离线路径，优先读取预存的 JSON 结果文件（历史目录存有 3 份静态样例），缺失时走图像或空回退分支。经只读审计，其中代表性预存样例（逻辑键 \texttt{Model\_A / slw8 / attention\_fusion / moe-true / RGB / P\_005}）的顶层字段结构摘录如下（列表项仅展示前 2 条以示契约，数值属历史静态演示样例，不充当算法定量指标）：

\begin{lstlisting}[language={},basicstyle=\footnotesize\ttfamily,frame=single,numbers=left,breaklines=true,xleftmargin=2em,xrightmargin=1em]
{
  "metrics": {
    "mAP": 0.8567,
    "rank1": 0.9234
  },
  "rank_list": [
    {
      "id": "000258_cam1_0_01",
      "image_url": "/datasets/RGB/000258_cam1_0_01.jpg",
      "score": 0.9923,
      "timestamp": "2025-10-20 11:00:00",
      "camera_id": "C01"
    },
    {
      "id": "000258_cam1_0_02",
      "image_url": "/datasets/RGB/000258_cam1_0_02.jpg",
      "score": 0.9456,
      "timestamp": "2025-10-20 11:05:00",
      "camera_id": "C02"
    }
  ],
  "echo": {
    "target_id": "P_005",
    "query_modality": "RGB",
    "config": {
      "model_id": "Model_A",
      "sliding_window": 8,
      "fusion_method": "attention_fusion",
      "use_moe": true
    }
  }
}
\end{lstlisting}

面向第 6 章 6.3.2 节规划的系统演进路线，该结构化契约可作为未来统一 JSON 归档清单与按需在线 GPU 推理服务扩展的参考接口骨架，届时须补充精确检查点 SHA-256 摘要、查询帧文件名及数据集过滤协议字段以实现全链路可追溯。
"""
    (OUT_CHAPTERS / "app_c_engineering.tex").write_text(tex, encoding="utf-8")
    print("[OK] app_c_engineering.tex")


# ---------------------------------------------------------------------------
# Blind-safe backmatter placeholders (publications & acknowledgements)
# ---------------------------------------------------------------------------

def generate_backmatter():
    pub_tex = r"""%!TEX encoding = UTF-8 Unicode
% 攻读学位期间主要研究成果（双盲送审脱敏占位）

\chapter{攻读学位期间主要研究成果}

\noindent （双盲匿名送审版已隐去作者姓名、发表载体及项目编号等身份识别信息；终稿取消 \texttt{blind} 选项后按学院规范补填。）
"""
    ack_tex = r"""%!TEX encoding = UTF-8 Unicode
% 致谢（双盲送审脱敏占位）

\begin{acknowledgements}
（根据湖南大学研究生学位论文双盲送审匿名规范，本送审版本已隐去导师姓名、课题组/实验室名称及个人相关信息，待盲审通过后于终稿归档版中完整补录致谢正文。）
\end{acknowledgements}
"""
    (OUT_CHAPTERS / "publications.tex").write_text(pub_tex, encoding="utf-8")
    (OUT_CHAPTERS / "acknowledgements.tex").write_text(ack_tex, encoding="utf-8")
    print("[OK] publications.tex, acknowledgements.tex")


def main():
    convert_abstract()
    chapters = [
        ("ch01_introduction.md", "ch01_introduction.tex", 1),
        ("ch02_related_work.md", "ch02_related_work.tex", 2),
        ("ch03_visual_moe.md", "ch03_visual_moe.tex", 3),
        ("ch04_semantic_guidance.md", "ch04_semantic_guidance.tex", 4),
        ("ch05_visualization_system.md", "ch05_visualization_system.tex", 5),
        ("ch06_conclusion.md", "ch06_conclusion.tex", 6),
    ]
    for md_f, tex_f, num in chapters:
        convert_chapter(md_f, tex_f, num)
    generate_appendix_a()
    generate_appendix_b()
    generate_appendix_c()
    generate_backmatter()
    print("\nALL CHAPTERS & APPENDICES GENERATED SUCCESSFULLY.")


if __name__ == "__main__":
    main()
