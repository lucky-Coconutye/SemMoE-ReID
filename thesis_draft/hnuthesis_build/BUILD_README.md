# 湖南大学硕士学位论文 `hnuthesis` LaTeX 工程构建与编译说明（BUILD_README）

- **论文中文题目**：多模态目标重识别方法与可视化系统
- **论文英文题目**：Multimodal Object Re-Identification Methods and a Visualization System
- **学位类别与专业领域**：电子信息（专业学位）— 计算机技术
- **当前构建模式**：双盲匿名送审版（`\documentclass[master,blind,super]{hnuthesis}`）
- **工程根目录**：`E:\SemMoE-ReID-Reports\thesis_draft\hnuthesis_build\`
- **保护边界声明**：本目录为完全独立的只读拷贝与衍生排版工程，**未改动** `E:\SemMoE-ReID`、`E:\MambaProReid`、`E:\SemMoE-ReID-Reports\research_harness\sources\hnuthesis\` 及 `E:\SemMoE-ReID-Reports\thesis_draft\chapters\*.md` 中的任何原始文件。

---

## 一、工程目录结构

```text
hnuthesis_build/
├── main.tex                       # 主控文件（master, blind, super 选项，统一编号与宏定义）
├── metadata.tex                   # 封面元数据配置（专业学位字段 + 双盲匿名占位）
├── hnuthesis.cls                  # 湖南大学学位论文文档类（只读拷贝自 sources/hnuthesis）
├── hnunumerical.bst               # GB/T 7714 顺序编码参考文献样式
├── simsun.ttc / simhei.ttf        # 模板随附宋体、黑体字库
├── run.sh                         # Linux/macOS/Git Bash 下 latexmk 编译脚本
├── main.pdf                       # 本地 Tectonic 真实试编生成的 95 页完整 PDF（5.62 MiB）
├── main.log / main.blg            # 真实编译与 BibTeX 日志（0 报错、0 缺失引文、0 Overfull）
├── BUILD_README.md                # 本构建与终核说明文档
├── ref/
│   └── refs.bib                   # 49 篇核验文献库（同步自 references_expanded.bib，100% 被引）
├── scripts/
│   └── md2tex_sync.py             # 只读同步 scripts：chapters/*.md + CSV → chapters/*.tex
├── chapters/
│   ├── abstract.tex               # 中英文摘要与关键词（同步自 ch00_abstract.md）
│   ├── ch01_introduction.tex      # 第 1 章 绪论
│   ├── ch02_related_work.tex      # 第 2 章 相关研究与技术基础（6 公式、2 三线表、1 图）
│   ├── ch03_visual_moe.tex        # 第 3 章 多尺度专家视觉读出方法（18 公式、算法 3-1、2 表、2 图）
│   ├── ch04_semantic_guidance.tex # 第 4 章 分谱语义引导设计与探索（7 公式、2 表、2 图）
│   ├── ch05_visualization_system.tex # 第 5 章 检索可视化系统设计与实现（3 表、3 图）
│   ├── ch06_conclusion.tex        # 第 6 章 总结与展望
│   ├── app_a_replay_table.tex     # 附录 A：12 次同种子复跑明细三线表（同步自 CSV）
│   ├── app_b_qualitative.tex      # 附录 B：MSVR310 000002、t-SNE、EigenCAM 定性素材及口径说明
│   ├── app_c_engineering.tex      # 附录 C：Top-10 缺件 404 截图与 FastAPI 备选原型接口摘要
│   ├── publications.tex           # 攻读学位期间主要研究成果（双盲送审占位）
│   └── acknowledgements.tex       # 致谢（双盲送审脱敏占位）
└── figures/
    ├── hnu_logo.png               # 湖南大学校徽
    ├── fig3_2_replay_peak_vs_final.{pdf,png}  # 图 3-2（已实嵌矢量 PDF）
    ├── fig4_2a_rgbnt201_000279_top10.png      # 图 4-2(a)（已实嵌）
    ├── fig4_2b_rgbnt100_000598_top10.png      # 图 4-2(b)（已实嵌）
    ├── fig5_3a_rank5_optimized.png            # 图 5-3(a)（已实嵌）
    ├── fig5_3b_rank1_baseline.png             # 图 5-3(b)（已实嵌）
    ├── appB_1_msvr310_000002_top10.png        # 附图 B-1（已实嵌）
    ├── appB_2_tsne_multiview.png              # 附图 B-2（已实嵌）
    ├── appB_3_eigencam_000299.png             # 附图 B-3（已实嵌）
    ├── appC_1_rank10_missing.png              # 附图 C-1（已实嵌）
    └── src_drawio/                            # 6 幅 Draw.io 架构/时序图原生源码
        ├── fig1_1_thesis_framework.drawio
        ├── fig2_1_mambapro_baseline.drawio
        ├── fig3_1_ms_moe_architecture.drawio
        ├── fig4_1_semantic_guidance_architecture.drawio
        ├── fig5_1_system_architecture.drawio
        └── fig5_2_interaction_sequence.drawio
```

---

## 二、6 幅 Draw.io 架构/时序图零改代码导出映射表

正文中 6 幅 Draw.io 图件均通过 `main.tex` 中定义的 `\hnuDrawioGraphic` 优雅容错宏加载：**优先加载 `figures/<目标文件名>.pdf`，其次回退 `.png`，若均不存在则自动绘制规范占位框**。导出以下 6 份矢量 PDF 放入 `figures/` 目录后，直接重新编译即可自动无损替换，**无需修改任何 `.tex` 代码**：

| 正式图号 | Draw.io 源码路径（相对本工程根） | 目标矢量 PDF 路径（放入即自动生效） | 排版宽度 |
|---|---|---|---|
| **图 1-1** | `figures/src_drawio/fig1_1_thesis_framework.drawio` | `figures/fig1_1_thesis_framework.pdf` | `0.96\textwidth` |
| **图 2-1** | `figures/src_drawio/fig2_1_mambapro_baseline.drawio` | `figures/fig2_1_mambapro_baseline.pdf` | `0.96\textwidth` |
| **图 3-1** | `figures/src_drawio/fig3_1_ms_moe_architecture.drawio` | `figures/fig3_1_ms_moe_architecture.pdf` | `0.98\textwidth` |
| **图 4-1** | `figures/src_drawio/fig4_1_semantic_guidance_architecture.drawio` | `figures/fig4_1_semantic_guidance_architecture.pdf` | `0.96\textwidth` |
| **图 5-1** | `figures/src_drawio/fig5_1_system_architecture.drawio` | `figures/fig5_1_system_architecture.pdf` | `0.96\textwidth` |
| **图 5-2** | `figures/src_drawio/fig5_2_interaction_sequence.drawio` | `figures/fig5_2_interaction_sequence.pdf` | `0.96\textwidth` |

### 一键导出方法
- **方式 A（Draw.io Desktop / diagrams.net 网页版）**：逐个打开 `figures/src_drawio/*.drawio`，选择「文件 → 导出为 → PDF」，勾选 **裁剪（Crop）** 与 **包含我的图表的副本/内嵌字体**，按上表文件名保存至 `figures/`。
- **方式 B（安装 Draw.io Desktop 后批量 CLI 导出）**：
  ```powershell
  Set-Location "E:\SemMoE-ReID-Reports\thesis_draft\hnuthesis_build"
  Get-ChildItem "figures\src_drawio\*.drawio" | ForEach-Object {
    $out = Join-Path "figures" ($_.BaseName + ".pdf")
    & "C:\Program Files\draw.io\draw.io.exe" -x -f pdf --crop -o $out $_.FullName
  }
  ```

---

## 三、本地编译链检测与实际试编验证记录

### 3.1 本机编译环境检测结果（2026-12-12 实测）

| 工具 | 系统 PATH 检测 | 实际定位与版本 |
|---|---|---|
| `xelatex` / `latexmk` / `bibtex` / `biber` / `pdflatex` / `lualatex` | 未安装（NOT FOUND） | 本机未安装完整 TeX Live 或 MiKTeX |
| `tectonic.exe`（内置 XeTeX + BibTeX 引擎） | 未在 PATH，**已在本机定位** | `C:\Program Files\WindowsApps\OpenAI.CodexPrimaryRuntime.v26-1210-742-0_26.1210.742.0_x64__3k8sg7r9htsxt\dependencies\native\tectonic\tectonic.exe`（**Tectonic 0.17.0+20260731**） |
| 离线 TeX 包缓存 | — | `E:\SemMoE-ReID-Reports\research_harness\runtime\tectonic-cache`（已预热 `ctexbook`/`hnuthesis` 全部所需宏包，只读命中） |

### 3.2 真实试编结果（100% 离线复现通过）

在 `E:\SemMoE-ReID-Reports\thesis_draft\hnuthesis_build\` 执行：

```powershell
Set-Location "E:\SemMoE-ReID-Reports\thesis_draft\hnuthesis_build"
$env:TECTONIC_CACHE_DIR = "E:\SemMoE-ReID-Reports\research_harness\runtime\tectonic-cache"
$t = "C:\Program Files\WindowsApps\OpenAI.CodexPrimaryRuntime.v26-1210-742-0_26.1210.742.0_x64__3k8sg7r9htsxt\dependencies\native\tectonic\tectonic.exe"
& $t -X compile main.tex --keep-logs --only-cached
```

**真实编译产物与日志核验结果**：
- **命令退出码**：`0`（多轮 XeTeX + BibTeX + xdvipdfmx 全部通过，耗时约 36 秒）
- **生成文件**：`main.pdf`（**95 页**，**5,897,112 字节 / 5.62 MiB**）
- **参考文献核验（`main.blg`）**：`hnunumerical.bst` 正常加载 `ref/refs.bib`，49 篇文献 100% 解析，**0 条未定义引用**，**0 条 BibTeX 报错/警告**
- **交叉引用与字体核验（`main.log`）**：**0 条未定义引用**、**0 个缺失字符**、**0 处 `Overfull \hbox`**、**0 处 `Overfull \vbox`**
- **双盲元数据核验（PyMuPDF 检查）**：PDF `author` 元数据为空；中英文封面与内封的作者姓名、学号、本科院校、导师姓名均已由 `blind` 选项自动隐藏；页眉奇偶页与 95 页书签结构完整（含封面、原创声明、中英文摘要、目录、插图索引、附表索引、第 1–6 章、参考文献、附录 A/B/C、成果与致谢脱敏占位）
- **已知无害底层提示**：`algorithm2e.sty` 上游法文注释行（L284/299/550）的 UTF-8 替换警告与 `hnuthesis.cls` 原封面页 `Underfull \hbox` / `xdvipdfmx` 重复页锚点提示（与 `research_harness/VALIDATION_REPORT.md` 记录的官方模板示例一致，不影响版面呈现）。

### 3.3 其他环境一键编译方式

1. **TeX Live（Windows / Linux / macOS）**：
   ```bash
   latexmk -xelatex -halt-on-error main.tex
   ```
   或分步执行：
   ```bash
   xelatex main.tex && bibtex main && xelatex main.tex && xelatex main.tex
   ```
2. **Overleaf 云端编译**：
   - 将整个 `hnuthesis_build/` 目录打包为 `.zip`（可排除 `main.pdf`/`main.log`/`main.blg`）上传至 Overleaf；
   - 在左上角 **Menu → Compiler** 中切换为 **`XeLaTeX`**，主文档设为 `main.tex`；
   - 如 Overleaf Linux 环境中缺少 `Times New Roman`，可按 `hnuthesis` 模板说明改用 `Liberation Serif` 或上传字体文件。
3. **Markdown 修改后重新同步 `.tex`**：
   ```powershell
   & "C:\Program Files\WindowsApps\OpenAI.CodexPrimaryRuntime.v26-1210-742-0_26.1210.742.0_x64__3k8sg7r9htsxt\dependencies\python\python.exe" scripts\md2tex_sync.py
   ```
   （同步脚本严格只读 `thesis_draft\chapters\*.md` 与 `fig3_2_replay_source_data.csv`，并仅覆写 `hnuthesis_build\chapters\*.tex`。）

---

## 四、送审前学院规范终核清单

在正式提交双盲评审或答辩终稿前，请逐项核对《湖南大学研究生学位论文撰写规范》（湖大研字〔2025〕17 号）及信息科学与工程学院当年最新通知：

- [ ] **6 幅 Draw.io 矢量 PDF 导出**：按第二节映射表导出 6 个 `.pdf` 至 `figures/` 并重编，确认所有占位框均已替换为高清矢量图。
- [ ] **专业学位封面与英文学位名核对**：核查 `metadata.tex` 中 `\college{信息科学与工程学院}`、`\major{电子信息（专业学位）}`、`\workon{计算机技术}`、`\enmaster{Master of Electronic Information}`、`\submitdate`、`\defensedate` 与 `\endate` 是否与当年学院专硕附件完全一致。
- [ ] **第 6 章“总结与展望”是否带章号**：当前按全篇正文交叉引用（如“第 6 章”“第 6.3.1 节”）采用 `\chapter{总结与展望}`；若当年学院明确要求“总结与展望”采用不带章号的 `\begin{summary}` 环境，请同步调整正文引用表述。
- [ ] **电子审阅单面版 vs 双面打印版**：当前默认 `print`（双面打印，黑色链接）；若盲审平台要求单面彩色电子版，可将 `main.tex` 第 13 行改为 `\documentclass[master,blind,super,pdf]{hnuthesis}`。
- [ ] **双盲脱敏终检**：终审前人工通读 PDF 封面、内封、英文封面、声明页、附录、成果页与致谢页，确认无作者/导师实名、无学号、无实验室实名与无本地路径残留；盲审通过后移除 `blind` 选项，回填 `metadata.tex`、`chapters/publications.tex` 与 `chapters/acknowledgements.tex`。
- [ ] **待补实验回填槽位（`% SLOT-*`）**：全部 10 处槽位已转为纯 LaTeX 注释（`% SLOT-CH0-ABSTRACT`、`% SLOT-CH1-CONTRIB`、`% SLOT-CH3-B2/B2C/B3`、`% SLOT-CH4-MSVR-VIS/B4/B5`、`% SLOT-CH6-CONCL/FUTURE`），不输出到 PDF；后续完成统一补跑后可按槽位 ID 原位回填。
