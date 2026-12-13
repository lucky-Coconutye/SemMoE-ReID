# 全篇学位论文图件统一索引与核验清单（FIGURES_MANIFEST）

- **文档版本**：v1.0（Wave 4B Draw.io 逻辑/架构/时序图交付定版）
- **生成日期**：2026-12-12
- **适用学位论文**：《多模态目标重识别方法与可视化系统》（湖南大学电子信息专业学位硕士 · 双盲送审口径 `blind`，正式排版对接 `hnuthesis`）
- **图件总规模**：正文共 **9 幅图（图 1-1 至 图 5-3）**，附录共 **4 幅核心实证/定性图（附图 B-1 至 B-3、附图 C-1）**。
- **遵循技能与规范**：`drawio-reconstruction`（盒模型防裁切、零重叠坐标、正交无穿线连线、视觉逐项核验） + `OUTLINE_MASTER.md` + `THESIS_EVIDENCE_TABLES_AND_FIGURES.md` + `ENGINEERING_WRITING_AND_FIGURE_HANDOFF.md`。

---

## 一、全篇正文 9 幅图件总览与制作状态表

| 正式编号 | 原交接编号 | 所属章/节 | 正式中文图题 | 图件类型 | 源文件 / 已核验资产路径（相对或原始归档） | 制作与导出状态 | 建议版心排版宽度 | 双盲脱敏核查 |
|---|---|---|---|---|---|---|---|---|
| **图 1-1** | 新增 | 第 1 章 1.4.1 | 本文研究主线、三项核心工作与证据分工框架图 | Draw.io 原生逻辑架构图 | `thesis_draft/figures/fig1_1_thesis_framework.drawio`（`1280×790`） | `.drawio` 源码已完成并过全项校验；待 Draw.io 导出 PDF/PNG | 通栏 `0.98\textwidth` | **PASS**（零内部代号/路径） |
| **图 2-1** | 新增 | 第 2 章 2.1.2 | MambaPro 共享 CLIP 双路径编码与 AAM 读出位置示意图 | Draw.io 原生模型架构图 | `thesis_draft/figures/fig2_1_mambapro_baseline.drawio`（`1320×640`） | `.drawio` 源码已完成并过全项校验；待 Draw.io 导出 PDF/PNG | 通栏 `0.98\textwidth` | **PASS**（零内部代号/路径） |
| **图 3-1** | 图 3-A | 第 3 章 3.1.2 | 多尺度专家视觉读出模块（MS-MoE）与 AAM 分流读出总体架构图 | Draw.io 原生模型架构图 | `thesis_draft/figures/fig3_1_ms_moe_architecture.drawio`（`1380×780`） | `.drawio` 源码已完成并过拓扑零违规校验；待 Draw.io 导出 PDF/PNG | 通栏 `1.00\textwidth` | **PASS**（零内部代号/路径） |
| **图 3-2** | 图 3-B | 第 3 章 3.4.3 | RGBNT201 12 次同种子（seed 42）历史运行峰值轮与固定第 60 轮 mAP 成对对比图 | Python 科研定量图（`nature-figure`） | `thesis_draft/figures/fig3_2_replay_peak_vs_final.{pdf,png,svg}`（脚本：`plot_fig3_2_replay.py`；数据：`fig3_2_replay_source_data.csv`） | **已落盘完成**（PDF/PNG/SVG 全格式及源数据 CSV 齐全） | 单栏居中 `0.85\textwidth` | **PASS**（按公开批次与日志脱敏标注） |
| **图 4-1** | 图 4-A | 第 4 章 4.2.2 | 分谱语义引导框架离线文本缓存与 CMTF/IMSG 阶段引导机制图 | Draw.io 原生机制阶段图 | `thesis_draft/figures/fig4_1_semantic_guidance_architecture.drawio`（`1360×810`） | `.drawio` 源码已完成并过实/虚线边界校验；待 Draw.io 导出 PDF/PNG | 通栏 `0.98\textwidth` | **PASS**（零内部代号/路径） |
| **图 4-2** | 图 4-B | 第 4 章 4.4.2 | RGBNT201（查询 `000279`）与 RGBNT100（查询 `000598`）精选 Top-10 跨模态检索定性案例图组 | 已核验原始检索复合 PNG 拼图 | （a）`E:\SemMoE-ReID\remote_visuals\rank_best_aboutreid_style\rgbnt201_80.69\multimodal_ranked_list_000279_01_top10_best.png`<br>（b）`E:\SemMoE-ReID\remote_visuals\rank_best_aboutreid_style\rgbnt100_86.32\multimodal_ranked_list_000598_01_top10_best.png` | **原始高分辨率 PNG 已定位核验**；排版阶段按上下两栏 `(a)/(b)` 组合嵌入，保留原框色与标签 | 通栏上下双子图 `0.95\textwidth` | **PASS**（仅含公开数据集 ID，无路径） |
| **图 5-1** | 图 5-A | 第 5 章 5.2.1 | 多模态目标重识别检索可视化系统四层总体架构与双通道请求数据流图 | Draw.io 原生系统架构图 | `thesis_draft/figures/fig5_1_system_architecture.drawio`（`1380×820`） | `.drawio` 源码已完成并过无在线推理校验；待 Draw.io 导出 PDF/PNG | 通栏 `0.98\textwidth` | **PASS**（零内部代号/路径） |
| **图 5-2** | 图 5-B | 第 5 章 5.3.2 | 三谱目标抽样、双通道图件拉取、档位切换与缺件恢复交互时序图 | Draw.io 原生 UML 时序图 | `thesis_draft/figures/fig5_2_interaction_sequence.drawio`（`1360×950`） | `.drawio` 源码已完成并过全项校验；待 Draw.io 导出 PDF/PNG | 通栏 `0.98\textwidth` | **PASS**（零内部代号/路径） |
| **图 5-3** | 图 5-C | 第 5 章 5.4.2 | 检索可视化系统真实运行界面实证图（身份 `000258`：Top-5 优化结果主视图与 Top-1 基线结果辅助视图） | 已核验无头浏览器整页截图（`1680×1024`） | 主视图：`E:\SemMoE-ReID-Reports\ENGINEERING_064_RANK5_OPTIMIZED.png`<br>辅助视图：`E:\SemMoE-ReID-Reports\ENGINEERING_064_RANK1_BASELINE.png` | **原始实证截图已定位核验**；正文按 `(a)` 主视图 + `(b)` 辅助视图排布，禁止跨档位推断算法增益 | 通栏上下双子图 `0.95\textwidth` | **PASS**（本地回环截屏，无个人实名） |

---

## 二、附录图件索引与口径边界表

| 附录编号 | 对应附录 | 图题建议 | 已核验原始资产路径 | 纳入理由与强制口径边界 |
|---|---|---|---|---|
| **附图 B-1** | 附录 B | MSVR310 跨场景车辆查询 `000002` 精选 Top-10 跨模态检索定性案例 | `E:\SemMoE-ReID\remote_visuals\rank_best_aboutreid_style\msvr310_45.54\multimodal_ranked_list_000002_01_top10_best.png` | Top-10 命中 3/10（三行分谱排版）；**单列于附录原因**：历史图集脚本采用“同 PID 同 camera 排除”，与 MSVR310 正式训练验证“同 PID 同 scene 排除”口径不同，不得与表 4-2 混淆。 |
| **附图 B-2** | 附录 B | RGBNT201 三尺度视觉特征 t-SNE 多视图聚类分布定性参考图 | `E:\SemMoE-ReID\remote_visuals\tsne_multiview.png` | 覆盖 30 个测试身份，可见紧凑簇与同类多簇并存；属定性辅证，排版图注须明确标注对应历史权重核绑边界，不替代定量主表。 |
| **附图 B-3** | 附录 B | RGBNT201 单样本（`000299`）跨模态 EigenCAM 显著性响应定性参考图 | `E:\SemMoE-ReID\remote_visuals\eigencam_000299.png` | 直观呈现 RGB / NIR / TIR 三谱激活区域差异；属单样本定性观察，无反事实干预检验，不作为因果归因证据。 |
| **附图 C-1** | 附录 C | 检索可视化系统身份 `000258` 切换 Top-10 缺件 404 回退空白占位界面截图 | `E:\SemMoE-ReID-Reports\ENGINEERING_064_RANK10_MISSING.png` | EV4 异常容错与恢复闭环直接视觉证据（1680×1024 无头 Edge 实测，展示 `ERR_BLOCKED_BY_ORB` 后 Ant Design `<Image>` 空白占位回退，且顶部切换控件仍保持可用）。 |

---

## 三、正文全部 9 幅图完整定版图注（与第 1–5 章正文 100% 对齐）

### 图 1-1（第 1 章 1.4.1 节）
- **中文图题**：本文研究主线、三项核心工作与证据分工框架图
- **完整图注**：全文围绕同一 RGB–NIR–TIR 三谱目标重识别任务及 MambaPro 双路径基线，展开第 3 章多尺度专家视觉读出方法（MS-MoE，Q1/Q2）、第 4 章分谱语义引导设计与探索（CMTF/IMSG，Q3）与第 5 章检索可视化系统设计与实现（E）三项核心工作。实线体现第 3 章与第 5 章之间的离线检索工件产出与消费关系；虚线明确界定第 3 章与第 4 章维持独立证据链（历史存在联合运行配置，但不预设跨章确定性叠加净增益）以及第 4 章三库精选语义图集当前独立存档、未绑定默认服务的工程边界。

### 图 2-1（第 2 章 2.1.2 节）
- **中文图题**：MambaPro 共享 CLIP 双路径编码与 AAM 读出位置示意图
- **完整图注**：配对三谱图像 $(I^{(R)}, I^{(N)}, I^{(T)})$ 依次输入共享冻结 CLIP ViT-B/16，经相机侧信息嵌入（SIE）、逐层协同残差提示（SRP）与并行前馈适配器（PFA）输出 512 维序列 $X^{(m)}$（1 个 CLS token 与 $N=128$ 个 patch tokens）。进入 AAM 入口后双路径严格分离：仅原始 patch 序列送入 $L=2$ 层 `MM_SS2D` 执行模态内（`SS2D_intra`）与模态间（`SS2D_inter`）状态空间扫描，CLS token 绕过扫描并与扫描后 patch 均值拼接，经各谱独立 `LayerNorm+Linear` 降维后三谱拼接为 $3D=1536$ 维检索向量。虚线框标出第 3 章 MS-MoE 的介入锚点：仅作用于 CLIP 输出端至 AAM 入口之间的同谱 CLS 残差支路，原 patch 序列无损进入 MA。

### 图 3-1（第 3 章 3.1.2 节）
- **中文图题**：多尺度专家视觉读出模块（MS-MoE）与 AAM 分流读出总体架构图
- **完整图注**：共享参数的 CLIP ViT-B/16 编码器对 RGB、NIR、TIR 三谱输入依次提取序列张量（1 个 CLS token 与 $N=128$ 个一维展平 patch tokens，特征维度 $D=512$）。MS-MoE 支路仅读取局部 patch 序列，经步长等于核宽的一维分组卷积（$s \in \{4, 8, 16\}$，指一维 token 分组长度而非二维空间窗口）与 `AdaptiveAvgPool1d` 全局平均池化生成三路尺度摘要，分别送入尺度专属专家网络（含内部恒等残差）并由样本条件门控网络执行密集加权融合（Top-$k$ 开关关闭），经 `FinalFusion` 后以残差方式回注至 CLS token（$\tilde{c}^{(m)} = c^{(m)} + f_{\text{moe}}^{(m)}$）。原始 patch 序列保持无损直通，在进入 AAM 后独立送入 `MM_SS2D` 状态空间块完成跨模态扫描，最终与增强后的 CLS token 拼接降维输出 $3D=1536$ 维三谱联合检索表示。

### 图 3-2（第 3 章 3.4.3 节）
- **中文图题**：RGBNT201 12 次同种子（seed 42）历史运行峰值轮与固定第 60 轮 mAP 成对对比图
- **完整图注**：分别展示两批次（第一批次 3 次、第二批次 9 次）共 12 次三尺度 MS-MoE 历史运行的训练期间峰值轮 mAP 与固定第 60 轮 mAP，连线长度直观反映各运行的峰末轮回落幅度。12 次运行中有 11 次末轮低于各自峰值轮，最大回落达 2.0 个百分点（第 30 轮 78.7% 回落至第 60 轮 76.7%）。本图仅描述该组同种子归档运行的选轮敏感性特征，不替代多种子统计区间。

### 图 4-1（第 4 章 4.2.2 节）
- **中文图题**：分谱语义引导框架离线文本缓存与 CMTF/IMSG 阶段引导机制图
- **完整图注**：实线方框与实线箭头标注经只读源码及资产审计已定位的真实数据流与配置开关，包括配对三谱图像、三库分谱描述 JSON、冻结 CLIP 预编码 `.pt` 缓存、数据加载器文本字典传递接口（`DATASETS.USE_TEXT_FEATURES`）及语义控制开关（`USE_TEXT_FUSION`、`TEXT_FUSION_WEIGHT`、`USE_MODAL_GUIDANCE`）；虚线方框与虚线箭头明确标示 CMTF（训练期 AAM 聚合后融合）与 IMSG（检索期 AAM 聚合前校正）的设计职责位置，不暗示未经源码逐行核实的内部张量维度或注意力结构。视觉侧 MS-MoE 分支标注为“按运行配置可选”，以如实体现 RGBNT100 语义微调关闭视觉 MoE、而 RGBNT201/MSVR310 相关运行开启视觉 MoE 的历史配置差异。

### 图 4-2（第 4 章 4.4.2 节）
- **中文图题**：RGBNT201（查询 `000279`）与 RGBNT100（查询 `000598`）精选 Top-10 跨模态检索定性案例图组
- **完整图注**：（a）RGBNT201 查询 `000279`（权重指向 `Archive-201-S2Text-005`，文本系数 `0.05`），采用三行分谱排版（依次为 RGB、NIR、TIR），蓝框为查询、绿框为同身份命中、红框为误排，Top-10 共命中 8 个同身份候选；（b）RGBNT100 查询 `000598`（权重指向 `Archive-100-S2Text-003`，文本系数 `0.03`，视觉 MoE 关闭），采用单候选三谱拼接排版，Top-10 全部命中 10 个同身份候选。精选边界：脚本按顺序优先抽取 Top-10 含至少 1 个同身份正例的查询（每库 12 例），单查询命中数仅作定性示意，不可外推为全量统计；MSVR310 样例 `000002`（Top-10 命中 3 个）因脚本过滤口径与正式评估不同，单独收录于附录 B。

### 图 5-1（第 5 章 5.2.1 节）
- **中文图题**：多模态目标重识别检索可视化系统四层总体架构与双通道请求数据流图
- **完整图注**：架构依次分为离线计算层（历史可视化脚本 `visualize_ranked_list.py`）、本地归档层（三谱同名测试样本池 `RGB/NI/TI` 与按 $K$ 档位及运行号组织的 `Rank_results` 目录）、后端服务层（默认 Python 标准库服务 `simple_server.py`，监听 `127.0.0.1:8001`；另单列未接入默认链路的 FastAPI 备选原型 `backend/main.py`）以及前端交互层（React 18 + TypeScript + Vite 开发服务，监听 `127.0.0.1:5173`）。网络请求分双通道运行：Axios JSON 与三谱样本 JPEG 经 Vite 代理转发至 `:8001`，结果面板 `ResultPanel` 直连 `localhost:8001` 拉取预生成排名 PNG。第 4 章分谱语义引导实验产出的独立检索图集标示为外部独立研究资产，未绑定至默认服务路径；全图无默认服务在线推理箭头。

### 图 5-2（第 5 章 5.3.2 节）
- **中文图题**：三谱目标抽样、双通道图件拉取、档位切换与缺件恢复交互时序图
- **完整图注**：依次呈现用户操作、前端组件（`TargetImagePanel` / Zustand / `ResultPanel`）、Vite 代理（`:5173`）、Python 后端（`simple_server.py :8001`）与本地磁盘的完整交互。上半段展示身份 `000258` 随机抽样（`000258_cam2_0_06.jpg` 投影至 `PID=000258`）、三路 `128×256` JPEG 代理加载及 `ResultPanel` 直连 `:8001` 拉取 Top-1/Top-5 双角色真实 PNG 的过程；下半段展示切至 Top-10 触发后端 `404 JSON`、浏览器 `ERR_BLOCKED_BY_ORB` 拦截并渲染内置空白占位图，随后切回 Top-1 恢复 `3158×3543` PNG 的容错闭环。前端“进行检索”模拟按钮不触发后端请求，未纳入主请求链。

### 图 5-3（第 5 章 5.4.2 节）
- **中文图题**：检索可视化系统真实运行界面实证图（身份 `000258`：Top-5 优化结果主视图与 Top-1 基线结果辅助视图）
- **完整图注**：采集于无头 Microsoft Edge 158（`1680×1024`，禁缓存）。界面四栏依次为模型配置、训练演示、三谱目标（显示 `000258_cam2_0_06.jpg` 三路原图）与归档检索结果面板（直连 `:8001` 渲染预生成多谱复合 PNG）。注：目标面板抽中帧与结果复合图内查询帧仅保证同属 PID `000258`，未建立同帧一一绑定；主视图（Top-5 优化，`6408×3543`）与辅助视图（Top-1 基线，`3158×3543`）用于展示多档位与双角色渲染能力，不以跨档位视图推断算法指标改善。

---

## 四、6 份 `.drawio` 技术校验、渲染环境与排版导出指引

### 4.1 自动化技术校验结果（全部 6/6 PASS）

全部 6 份原生 `.drawio` 文件均采用标准 `diagrams.net` XML 结构（`mxfile → diagram → mxGraphModel → root → mxCell`），经 PowerShell `.NET XmlDocument` 严格语法解析与几何/拓扑/双盲脚本核验，结果如下：

| 文件名 | 画布尺寸 | 总 `mxCell`（顶点/边） | 重复 ID | 零宽高 | 越界顶点 | 断链引用 | 兄弟文本重叠 | 脱敏违规 | 专项拓扑校验 |
|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| `fig1_1_thesis_framework.drawio` | `1280×790` | 42 (28 / 12) | 0 | 0 | 0 | 0 | 0 | 0 | 独立证据链与工件流清晰分离 |
| `fig2_1_mambapro_baseline.drawio` | `1320×640` | 52 (34 / 16) | 0 | 0 | 0 | 0 | 0 | 0 | 虚线锚点仅指 CLS，原 patch 直通 MA |
| `fig3_1_ms_moe_architecture.drawio` | `1380×780` | 67 (37 / 28) | 0 | 0 | 0 | 0 | 0 | 0 | **MS-MoE → `MM_SS2D` 违规边数 = 0** |
| `fig4_1_semantic_guidance_architecture.drawio` | `1360×810` | 41 (27 / 12) | 0 | 0 | 0 | 0 | 0 | 0 | 实线已审计开关与虚线设计位置严格分离 |
| `fig5_1_system_architecture.drawio` | `1380×820` | 46 (32 / 12) | 0 | 0 | 0 | 0 | 0 | 0 | 无默认服务在线推理边；FastAPI/第4章单列 |
| `fig5_2_interaction_sequence.drawio` | `1360×950` | 43 (13 / 28) | 0 | 0 | 0 | 0 | 0 | 0 | 含正常/Top-10 404/恢复闭环；模拟不入主链 |

### 4.2 渲染预览状态如实说明（不编造预览结果）

1. **Draw.io CLI 探测结果**：本机环境中未检测到 Draw.io Desktop/CLI 可执行文件（`draw.io.exe` / `drawio`），因此尚未在 `thesis_draft/figures/` 中通过 `draw.io -x` 生成官方 CLI 导出的 `.pdf` / `.png` / `.svg` 预览文件。
2. **内部布局视觉自检**：为确保交付的 `.drawio` 源码在排版密度、盒模型高度、走廊间距和连线路径上零缺陷，制作过程中已在独立临时目录借助本机无头 Microsoft Edge 对同源几何布局执行了两轮全尺寸视觉审查，并完成了标题单行化、总线错层避让、Zustand 条无穿线重构及垂直间距扩展。
3. **Wave 6（`hnuthesis` LaTeX 正式排版）一键导出建议**：
   - **矢量优先（推荐用于 LaTeX）**：使用 Draw.io Desktop 或 diagrams.net 打开上述 6 份 `.drawio` 文件，选择「文件 → 导出为 → PDF（勾选“裁剪”与“内嵌字体”）」输出同名 `.pdf` 矢量图，同时可按需导出 300 DPI PNG 作为 Word/答辩 PPT 备用；
   - **批量 CLI 命令（安装 Draw.io Desktop 后）**：可直接调用 `draw.io.exe -x -f pdf --crop -o <out>.pdf <in>.drawio` 一次性完成 6 幅矢量图导出。

### 4.3 排版规范与双盲送审最终核查结论

- **字体与缩放**：全套 6 幅 `.drawio` 统一采用 `Microsoft YaHei`（中英混排工整），正文字号 10.2–12 px、标题 12–15 px；按 A4 论文版心宽度（约 15–16 cm）以 `0.98\textwidth` 缩放插入后，最小等效打印字号折合约 7.5–8.5 pt（清晰可读），且低饱和度蓝/青/琥珀/紫/珊瑚五色方案在灰度打印下仍具良好明度区分。
- **双盲与证据红线核查**：6 份 `.drawio` 源码经全文本扫描，**零出现**内部研发代号（`IDEA01`、`IDEA02`）、**零出现**任何本地绝对路径或个人身份信息；全部维度（$N=128, D=512, 3D=1536, s\in\{4,8,16\}, \approx 11.94\text{M}$）、实测数字（`836` 组 / `30` PID、`60/6/0` PNG、`000258` 四张 PNG 字节与分辨率、`7.03–22.18 ms`、`2,056 ms`）及证据边界表述与第 1–5 章正文 100% 吻合。
