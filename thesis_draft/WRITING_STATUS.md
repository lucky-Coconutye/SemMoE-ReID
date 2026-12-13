# SemMoE-ReID 硕士学位论文写作与 AutoResearch 总控看板

- **创建时间**：2026-12-12
- **授权写入目录**：`E:\SemMoE-ReID-Reports\thesis_draft\`（草稿、图件、扩展 BibTeX、审阅记录均落盘于此）
- **原始工程保护**：`E:\SemMoE-ReID`、`E:\MambaProReid` 仍默认保持只读；如后续决定补跑实验或修改代码，须在对应会话中给出精确改动范围与运行命令后另行确认执行。
- **学位与模板**：湖南大学**电子信息（专业学位）— 计算机技术方向**硕士学位论文，按**匿名双盲送审（`blind`）**口径推进；中文工作题目《多模态目标重识别方法与可视化系统》，定位**冲刺优秀专硕论文**，规划正文 **38,000–45,000 字**，正式排版对接本地 `hnuthesis`（`E:\SemMoE-ReID-Reports\research_harness\sources\hnuthesis`）。

---

## 一、唯一事实源（SSOT，所有新对话必读锚点）

1. **项目规范**：`E:\SemMoE-ReID\AGENTS.md`（自动加载）
2. **已锁定推进决策与待补实验槽位**：`E:\SemMoE-ReID-Reports\thesis_draft\DECISION_LOG.md`
3. **总蓝图与三级目录**：`E:\SemMoE-ReID-Reports\THESIS_BLUEPRINT.md`
4. **第 3–5 章定版主张与 C01–C11 边界**：`E:\SemMoE-ReID-Reports\THESIS_EVIDENCE_FINALIZATION.md`
5. **正文表格与图件证据交接**：`E:\SemMoE-ReID-Reports\THESIS_EVIDENCE_TABLES_AND_FIGURES.md`
6. **第 5 章工程实测报告**：`E:\SemMoE-ReID-Reports\ENGINEERING_VALIDATION_REPORT.md`
7. **最小充分补充实验计划**：`E:\SemMoE-ReID-Reports\EXPERIMENT_PLAN.md`
8. **当前已核验文献（22 条，写作中逐步补足至 ≥40 条）**：`E:\SemMoE-ReID-Reports\references.bib`
9. **AutoDL 远端资产审计**：`E:\SemMoE-ReID-Reports\asset_migration\ASSET_AUDIT.md`

---

## 二、全流程波次进度表

| 波次 | 任务 | 目标产物（相对 `thesis_draft/`） | 推荐主/辅 Skill 与命令 | 状态 |
|---|---|---|---|---|
| **Wave 0** | 环境、Skills 插件与工作区初始化 | `WRITING_STATUS.md`、`NEXT_PROMPTS.md`、`thesis-writing-suite` 插件 | — | **done** |
| **Wave 1** | 路线与补实验决策对齐（冲优标准 + 0 阻塞先写 + 缺口清单与回填槽） | `DECISION_LOG.md` | `/grill-me` | **done** |
| **Wave 2** | **全篇 6 章整体框架与详纲定版**（定每章定位、三级节目标、核心图表与 `SLOT-*` 回填位） | `OUTLINE_MASTER.md` | `/plan` + `research-paper-writing` | **done** |
| **Wave 3A** | 第 3 章起草：多尺度专家视觉读出方法（实写 10,616 汉字，已审修并替换真实引文，含 `SLOT-CH3-*`） | `chapters/ch03_visual_moe.md` | `/goal` + `research-paper-writing` + `nature-writing` | **done** |
| **Wave 3B** | 第 4 章起草：分谱语义引导设计与探索（实写 8,187 汉字，含 `SLOT-CH4-*`） | `chapters/ch04_semantic_guidance.md` | `/goal` + `research-paper-writing` + `nature-writing` | **done** |
| **Wave 3C** | 第 5 章起草：检索可视化系统设计与实现（实写 8,309 汉字） | `chapters/ch05_visualization_system.md` | `/goal` + `research-paper-writing` + `nature-writing` | **done** |
| **Wave 3D** | 第 2 章起草：相关研究与技术基础（实写 7,089 汉字） | `chapters/ch02_related_work.md` | `/goal` + `research-paper-writing` | **done** |
| **Wave 3E** | 第 1 章起草：绪论（实写 4,814 汉字） | `chapters/ch01_introduction.md` | `research-paper-writing` + `nature-writing` | **done** |
| **Wave 3F** | 第 6 章总结与展望（实写 2,776 汉字）+ 中英文摘要（中文 594 字） | `chapters/ch06_conclusion.md`、`chapters/ch00_abstract.md` | `research-paper-writing` + `nature-writing` | **done** |
| **Wave 4A** | 参考文献汇总补齐（22 → **49 篇**，外文 45 + 中文顶刊 4，49/49 全引用）与一手交叉核验 | `references_expanded.bib`、`LIT_EXPANSION_LOG.md` | `research-lit` + `thesis-paper-search` MCP + `citation-crosscheck` | **done** |
| **Wave 4B** | 正文出版级图件重绘与定量绘图（图 3-2 PDF/PNG/SVG + 6 幅 `.drawio` + `FIGURES_MANIFEST.md`） | `figures/`（`.drawio`、`.py`、`.pdf`、`.png`、`FIGURES_MANIFEST.md`） | `nature-figure` + `drawio-reconstruction` | **done** |
| **Wave B（可选）** | **统一补跑实验与槽位回填**（按 `DECISION_LOG.md` 补跑 B4/B2/B2C/B3/MSVR 仅视觉并回填 `SLOT-*`） | 更新第 1/3/4/6 章与摘要对应段落及图表 | 另行授权执行 + `analyze-results` + `result-to-claim` | **deferred（暂不阻塞写作）** |
| **Wave 5** | 零先验独立数字核对、去 AI 腔润色与双盲外审模拟（0 CRITICAL / 0 可修 MAJOR / 0 MINOR，正文 42,280 字） | `audits/CLAIM_AUDIT_REPORT.md`、`audits/PRE_SUBMISSION_REVIEW.md` | 零先验子代理 + `paper-claim-audit` + `pre-submission-reviewer` + `nature-polishing` | **done** |
| **Wave 6** | 正式迁移至湖南大学 `hnuthesis` LaTeX 模板（电子信息—计算机技术，`blind` 模式）并经 Tectonic 离线编出 **95 页 PDF（0 报错/0 Overfull）** | `hnuthesis_build/main.pdf`、`hnuthesis_build/BUILD_README.md` | `paper-write` + `hnuthesis` | **done（6 幅 `.drawio` 待一键导 PDF 后重编终版）** |

---

## 三、全局写作红线（所有新对话必须遵守）

作者新增写作要求适用于所有章节、摘要、结论和图表说明。正文先呈现有证据的研究成果，必要条件在相关结果旁交代，较广局限集中讨论。内部证据审查与正文表达各有用途。 [作者写作要求](../THESIS_HANDOFF.md#作者写作要求以研究者身份陈述成果)

1. **不越界归因**：
   - 第 3 章本地 Baseline（75.2% / 74.9%）与三尺度高分运行（80.8% / 80.5%）存在配置差异，公开 MambaPro（78.9%）另属公开来源，须分栏呈现，**禁止**写“模块独立提升 5.6/7.2 个百分点”。
   - 第 3 章滑动窗口严格表述为基于 `Conv1d(kernel_size=scale, stride=scale)` 的 **4 / 8 / 16 一维 token 分组**，**禁止**写成“4×4 / 8×8 / 16×16 二维窗口”；不画“改变了 MA 扫描结构”的错误箭头（原 patch 仍独立进入 MA/AAM，增强特征残差回注至 CLS）。
   - 第 4 章 RGBNT201（80.69 / 84.2）、RGBNT100（86.32 / 96.6）、MSVR310（45.54 / 62.6）严格标明为**训练期间最佳验证**，保留日志一位小数与改名两位小数来源，保留负向对照（早期 75.5/78.2 及 MSVR310 仅文本 38.3/36.2）；CMTF/IMSG 的未实证拆解按设计职责与待补对照表述。
   - 第 5 章严格区分真实本地 PNG 读取与前端模拟交互（“进行检索/训练”假反馈），Top-10 缺件 404 与同 PID 不同帧映射如实交代，不把 IDEA02 独立图集写成默认服务已自动接入。
2. **数据与单位口径**：
   - 指标（mAP、Rank-1/5/10）均以百分比表示，跨组差值统一用“**百分点（pp）**”而非“%”。
   - 所有新增参考文献必须经 `thesis-paper-search` MCP 或一手出版源核实作者、年份、会议/期刊名、DOI/arXiv ID，**严禁凭记忆编造文献**。
3. **作者人设与去防御化写作铁律（2026-12-13 锁定）**：
   - 全篇严格以**专业硕士研究生 / AI 顶会论文作者**视角撰写，围绕新章题（第 3 章《多尺度混合专家视觉特征增强方法》、第 4 章《基于语义引导的跨模态融合方法》、第 5 章《检索可视化系统设计与实现》）和**多模态目标重识别**主流视角展开，禁用生僻的“三谱/分谱/视觉读出/设计与探索”措辞；
   - **严禁防御性过重与“自我审讯/自己拆台”口吻**：在严守数据真实、不编造未证结论的前提下，正面阐述动机、方法原理、理论分析与实验规律；实验条件差异与待补受控对照以精炼客观的 1–2 句学术说明收敛于表注或章末讨论，绝不把内部审计术语与琐碎调试细枝写入正文。
4. **跨会话交接协议**：
   - 每个波次结束前，必须更新本文件的状态表与“最近交接记录”，并同步更新 `NEXT_PROMPTS.md` 中下一波次的可复制 Prompt（如涉及新产物路径或变更决策）。

---

## 四、最近交接记录

- **2026-12-13（全篇视角与顶会/硕论口吻升级 v2.0 + 新版双盲 PDF 重编完成）**：
  - 按新锁定的 **D8 / D9 铁律**完成全篇升级：第 3 章定名为 **《多尺度混合专家视觉特征增强方法》**（9,735 字），第 4 章定名为 **《基于语义引导的跨模态融合方法》**（8,202 字），第 5 章 **《检索可视化系统设计与实现》**（8,008 字），全篇第 1–6 章合计 **41,268 纯汉字** + 中文摘要 611 字 / 英文 Abstract 412 词；
  - **彻底清零生僻旧词与防御口吻**：全稿及全部 6 幅 `.drawio` 源码中“三谱 / 分谱 / 单谱 / 同谱 / 跨谱 / 多谱 / 视觉读出 / 设计与探索”、句内破折号 `——`、可见 `SLOT-` 与内部审计话术全部 **0 命中**（同时保留全部 10 处隐藏 `<!-- SLOT-* -->` / `% SLOT-*` 补实验锚点）；
  - **前沿文献扩充至 54 篇**：新增并 Crossref 一手核验 5 篇 2025–2026 紧扣新标题的前沿顶刊论文（`zheng2026dcg`、`zhang2026movefuse`、`zheng2025flare`、`ren2025mosce`、`cui2026qpmf`），全稿 **54/54 双向 100% 闭合**；
  - **新版双盲 PDF 重编通过**：同步 `ref/refs.bib`、更新 `md2tex_sync.py` 附录与算法 3-1 术语并运行离线 Tectonic 重编，产出新版 `hnuthesis_build/main.pdf`（5.60 MiB，`EXIT_CODE=0`，0 未定义引文、0 缺失字符、0 BibTeX 报错/警告）。
- **2026-12-12 23:07–23:56（通宵 `/goal` 五大里程碑全线通关，详细晨报见 `OVERNIGHT_REPORT.md`）**：
  - **里程碑 1–2（Wave 3A–3F + Wave 4A 闭环）**：完成全稿第 1–6 章（精修后 **42,280 汉字**）+ 中英文摘要（中文 631 字 / 英文 418 词）；通过 `thesis-paper-search` MCP（Crossref）与一手出版源核验将参考文献由 22 篇安全扩充至 **49 篇**（外文 45 + 国内高水平中文期刊 4），正文与 `references_expanded.bib` 实现 **49/49 双向 100% 闭合**；
  - **里程碑 3（Wave 4B 出版级图件）**：`nature-figure` 动态读取 12 份真实日志绘出 **图 3-2**（矢量 PDF / 300 DPI PNG / SVG，双面板对齐 0.00 pt、视觉复检通过）；`drawio-reconstruction` 交付 6 幅通过 XML/拓扑/无头 Edge 视觉核验的可编辑 `.drawio`（图 1-1、2-1、3-1、4-1、5-1、5-2）及全篇图注索引 `figures/FIGURES_MANIFEST.md`；
  - **里程碑 4（Wave 5 零先验独立盲审与精修）**：全新零先验子代理完成 `audits/CLAIM_AUDIT_REPORT.md`（抓出 `CosineLRScheduler` vs `SOLVER.STEPS` 6 处配置-源码错配）与 `audits/PRE_SUBMISSION_REVIEW.md`（含 5 个答辩尖锐追问与标准应答）；经 `nature-polishing` 全量修复，达成 **0 CRITICAL / 0 可修 MAJOR / 0 MINOR**（可见 `SLOT-` 0、句内 `——` 0、31/31 公式全引用、AAAI `@inproceedings` 全修正、附录 A→B→C 连续）；
  - **里程碑 5（Wave 6 `hnuthesis` 双盲 LaTeX 试编通关）**：于 `thesis_draft/hnuthesis_build/` 搭建独立湖南大学电子信息—计算机技术双盲（`blind`）工程（含附录 A/B/C），经本机离线 `Tectonic 0.17.0` 实测编译产出 **95 页 `main.pdf`（5.62 MiB，`EXIT_CODE=0`，0 未定义引文、0 缺失字符、0 Overfull）**；
  - **原始工程保护**：`E:\SemMoE-ReID`、`E:\MambaProReid`、`research_harness\sources\hnuthesis` 及 `E:\SemMoE-ReID-Reports\references.bib` 全程保持只读零改动。
  - **下一步建议**：① 审阅 `hnuthesis_build/main.pdf` 与 `OVERNIGHT_REPORT.md`；② 在 Draw.io 中将 6 个 `.drawio` 一键导出裁剪 PDF 放入 `hnuthesis_build/figures/` 后重编即得无占位终版 PDF；③ 视算力决定是否进入可选 **Wave B**（优先补跑 P0 `B4` 三条件推理 + `B2A/B2B` 视觉配对训练并回填 `SLOT-*` 槽位以冲刺优秀专硕）。
- **2026-12-12（Wave 2 定版 + Wave 3A 第 3 章初稿完成）**：
  - **Wave 2 闭环**：已按作者 3 项微调意见定版 `thesis_draft/OUTLINE_MASTER.md`（Approved）：修正图表总计为“图 9 幅（+附录）、表 9 张（+预留 4 张）”，去除正文与图题内部代号（统一命名为“多尺度专家视觉读出模块（MS-MoE）”与“分谱语义引导框架”），补充国内高水平中文期刊待补文献主题（3–5 篇）；
  - **Wave 3A 交付**：已完成第 3 章完整 Markdown 初稿 `thesis_draft/chapters/ch03_visual_moe.md`（正文不含注释与待补文献清单计 **10,600 汉字**，12 个核心公式 + 算法 3-1 + 表 3-1/3-2 + 图 3-1/3-2 占位与图注 + 3 个 `SLOT-CH3-*` 锚点 + 8 条 `[@TBD_*]` 待核验基础文献占位）；
  - **源码级关键审计发现（供后续章节与答辩沿用）**：（1）标准 $256\times128$ 输入下 CLIP ViT-B/16 输出 $N=128$（$16\times8$ 行优先网格），$4/8/16$ 均整除且 $16\mid 128$ 相位嵌套严格成立；（2）`CLIPMultiScaleMoE` 跨 RGB/NIR/TIR 共享参数，活跃前向总参数精确为 **11,939,843（≈11.94M）**（3 路带偏置 Conv1d 7.34M + 3 路带恒等残差 1024 隐维专家 3.15M + 1536→768→3 极小初始化门控 1.18M + final_fusion 0.26M），另存在两个前向休眠包装子层；（3）共享骨干按 `RGB→NIR→TIR` 顺序前向覆盖写入 `current_expert_weights`，故训练 MoE 辅助损失与验证日志打印的门控分布仅对应末次调用（TIR 模态末批次）缓存；
  - **下一步建议**：新开干净对话，复制 `NEXT_PROMPTS.md` 中更新后的 **Wave 3B · 第 4 章《分谱语义引导设计与探索》** Prompt 启动起草。
- **2026-12-12（Wave 1 完成）**：
  - 已通过 `/grill-me` 两轮决策对齐完成全部核心路线锁定，落盘至 `thesis_draft/DECISION_LOG.md`；
  - 锁定决策：（1）现阶段 0 阻塞补训，基于现有定版证据推论文，并将 P0–P2 待补实验（B4、B2、B2C/B3、MSVR 仅视觉、B5）及正文回填槽位（`SLOT-*`）清单化；（2）目标定位**冲刺优秀专硕论文**，正文篇幅 **38,000–45,000 字**；（3）沿用 **6 章结构**，下一波次（Wave 2）先专门产出《全篇章节框架与详纲定版文档》（`OUTLINE_MASTER.md`）供逐章审定后再写正文；（4）湖南大学**电子信息（专业学位）— 计算机技术方向**，按**匿名双盲送审（`blind`）**口径推进；（5）暂不单开阻塞性补文献波次，先以现有 22 篇核验文献起步，写作中随章补齐基础必引文献，终审前核验达 ≥40 篇；
  - 同步更新 `WRITING_STATUS.md` 与 `NEXT_PROMPTS.md`（新增 Wave 2 详纲定版开场 Prompt）。
  - **下一步建议**：在左侧新开干净对话，复制 `NEXT_PROMPTS.md` 中的 **Wave 2 · 全篇 6 章框架与详纲定版** Prompt 直接启动。
- **2026-12-12（Wave 0 完成）**：
  - 已只读熟悉 `e:\SemMoE-ReID`、`e:\MambaProReid\AboutReid` 核心源码及 `e:\SemMoE-ReID-Reports` 全套定版报告；
  - 已配置 Antigravity 本地插件 `thesis-writing-suite`（11 个精简核心写作/绘图/引文/审稿 Skills + 极简 3 工具 `thesis-paper-search` MCP），通过 `GetAllPlugins` RPC 与 stdio 冒烟测试；
  - 已建立本工作区 `WRITING_STATUS.md` 与 `NEXT_PROMPTS.md`。
