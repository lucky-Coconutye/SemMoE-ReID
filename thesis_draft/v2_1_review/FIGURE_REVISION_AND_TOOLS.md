# 科研配图工具调研与改图记录

本版为《多模态目标重识别方法与可视化系统》的配图修订稿。整稿 64 页、14 幅图，其中 10 幅更新、1 幅新增。图面按论文版心检查。 [整稿 PDF](main_figure_revision.pdf) · [LaTeX 入口](main_figure_revision.tex) · [上版审阅稿](main_complete_review.pdf)

## GitHub 及工具调研

| 工具或技能 | 适合解决的问题 | 本稿中的使用 |
| --- | --- | --- |
| nature-figure | PDF 字形、元素碰撞和已渲染版式核查 | 使用本地 2.8.0，检查修订后的 11 幅图。 [GitHub](https://github.com/Yuan1z0825/nature-skills/tree/main/skills/nature-figure) |
| figures4papers / scientific-figure-making | Matplotlib 的配色、图例、字体和矢量导出 | 参考其图面规则，复跑图和 MSVR310 结果图由本论文数据重建。 [GitHub](https://github.com/ChenLiu-1996/figures4papers) |
| draw.io Desktop | 架构节点、连接关系和可编辑流程图 | 已有图 2-1 的 draw.io 源可继续编辑。本轮新结构图由同一份几何与标签定义导出 SVG/PDF。 [官方 GitHub](https://github.com/jgraph/drawio-desktop) |
| PaperBanana / PaperVizAgent | 用参考、规划、渲染与审查迭代为科研图探索构图 | 调研 Google Research 版本并采用先规划、后按证据落图的流程。 [官方 GitHub](https://github.com/google-research/papervizagent) · [论文](https://research.google/pubs/paperbanana-automating-academic-illustration-for-ai-scientists/) |
| Gemini Image / Nano Banana | 通过提示生成视觉草案 | 查阅官方模型说明。本机当前没有 Gemini 或 OpenRouter 凭据，这一轮的风格草案使用内置 ImageGen。使用无项目细节的通用构图提示，蓝／青／琥珀的层级及虚线标记用于本地重绘。 [Gemini 官方文档](https://ai.google.dev/gemini-api/docs/image-generation) |

## 每幅图的改动

| 编号与印刷页 | 改动及证据范围 |
| --- | --- |
| 图 1-1 · 第 5 页 | 用“研究问题、论文工作、验证依据”三行说明三个章节的对应关系。 [矢量图](figures/fig1_1_overview_figure_revision.pdf) |
| 图 3-1 · 第 14 页 | 将原图块扫描与 CLS 残差分开画出。用标准序列最前面的 16 个图块说明分组如何跨行。 [矢量图](figures/fig3_1_visual_paths_figure_revision.pdf) |
| 图 3-2 · 第 21 页 | 12 次同种子归档运行同轮配对，用空心方块和实心圆同时表示第 60 轮和最佳监测轮。 [数据](figures/fig3_2_replay_verified.csv) · [矢量图](figures/fig3_2_replays_cn_figure_revision.pdf) |
| 图 4-1 · 第 25 页 | 区别 IDEA 公开分谱描述、按样本键组织的向量及模型文本入参。虚框标识接入设计或待与历史运行绑定的步骤。绪论和第 4 章相关图注同步写明描述来源。 [IDEA 公开论文](https://arxiv.org/html/2503.10324v1#S4.SS1) · [矢量图](figures/fig4_1_text_provenance_figure_revision.pdf) |
| 图 4-2 · 第 29 页 | 新增 MSVR310 第 30 轮及第 60 轮相对同轮基线的 mAP 差值图。两条仅文本配置的负向观察与联合配置位于同一零轴。数据来自本稿表 4-2。 [数据](figures/fig4_msvr310_figure_revision.csv) · [矢量图](figures/fig4_msvr310_delta_figure_revision.pdf) |
| 图 4-3 · 第 30 页，图 B-1 · 第 47 页 | 重新排版三个真实归档案例。保留所有候选和原顺序，裁切旧标题与框线，再用统一的模态、序号与命中符号。RGBNT100 保留原拼接，并在正文写明导出的选例条件。 [正文案例](figures/fig4_cases_figure_revision.pdf) · [附录案例](figures/appB_1_cases_figure_revision.pdf) |
| 图 5-1 · 第 33 页，图 5-2 · 第 35 页 | 分开显示离线生成和本机复查，明确归档读取、HTTP 404 及切回可用档位的过程。 [系统结构](figures/fig5_1_offline_system_figure_revision.pdf) · [操作时序](figures/fig5_2_readout_sequence_figure_revision.pdf) |
| 图 5-3 · 第 37 页，图 C-1 · 第 49 页 | 用真实截图局部展示样本、档位和归档图件，以及缺件占位与切回 Top-1 的可用状态。 [系统界面](figures/fig5_3_interface_figure_revision.pdf) · [缺件案例](figures/appC_1_recovery_figure_revision.pdf) |

## 源文件与核对结果

- 脚本以现有的实验 CSV 和归档图片为输入。图件中的照片、伪彩色和界面来源均为真实文件裁切。候选顺序及标记在绘图时逐图核对原边框。草案里没有论文正文、数据、代码、图件或其他项目资料。 [结构图脚本](figures/draw_thesis_schematics_figure_revision.py) · [数据图与证据版式脚本](figures/draw_thesis_evidence_figure_revision.py)
- 11 幅图经 PDF 元素碰撞审计，零冲突。修订图的独立源 PDF 中，可审计的矢量文字最小 8.2 pt，截图自身文字为原始像素。各图在整稿中另做目视核对。整稿保留 43 条引用，编译未发现未解析引用或超版警告。有若干模板字体回退和松排提示。 
- 重画结构图和定量图同时提供 SVG，证据板使用保留原图像素的 PDF 和可复现脚本。生成示意只用于配色和组织草案。有关历史文本缓存、实际视觉谱路和独立实验对照的待核项仍载于评阅报告。 [全稿评阅](THESIS_REVIEW_COMPLETE_DRAFT.md)

在本目录使用已预热的缓存构建。

```powershell
$env:TECTONIC_CACHE_DIR = 'E:/SemMoE-ReID-Reports/research_harness/runtime/tectonic-cache'
tectonic -X compile main_figure_revision.tex --keep-logs --keep-intermediates --only-cached
```

