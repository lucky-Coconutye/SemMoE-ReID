# AutoResearch 毕设写作：各波次新对话开场 Prompt 清单

> **使用方式**：每次推进下一波次时，在左侧点击新建一个干净对话，直接复制下面对应波次的代码块发送即可。每个对话结束前，我都会自动更新 `WRITING_STATUS.md` 并按最新进展微调下一波 Prompt。

---

## Wave 1 · 路线与补实验决策对齐（已完成 ✅）

> **状态**：已于 2026-12-12 完成，决策与待补实验清单已落盘至 `E:\SemMoE-ReID-Reports\thesis_draft\DECISION_LOG.md`。

---

## Wave 2 · 全篇 6 章整体框架与详纲定版（已完成 ✅）

> **状态**：已于 2026-12-12 审定通过并落盘至 `E:\SemMoE-ReID-Reports\thesis_draft\OUTLINE_MASTER.md`（Approved）。

---

## Wave 3A · 起草第 3 章《多尺度专家视觉读出方法》（已完成 ✅）

> **状态**：已于 2026-12-12 完成初稿并落盘至 `E:\SemMoE-ReID-Reports\thesis_draft\chapters\ch03_visual_moe.md`（正文 **10,600 汉字**，通过字数、公式、脱敏与红线校验）。

---

## Wave 3B · 起草第 4 章《分谱语义引导设计与探索》（推荐下一个新对话 ⭐｜目标 8,200 字）

```text
/goal 请先只读加载 E:\SemMoE-ReID-Reports\thesis_draft\WRITING_STATUS.md、E:\SemMoE-ReID-Reports\thesis_draft\DECISION_LOG.md、E:\SemMoE-ReID-Reports\thesis_draft\OUTLINE_MASTER.md（第 4 章及统一符号/正式命名规范）、E:\SemMoE-ReID-Reports\THESIS_EVIDENCE_FINALIZATION.md（C06–C11）、E:\SemMoE-ReID-Reports\THESIS_EVIDENCE_TABLES_AND_FIGURES.md（表 4-A/4-B、图 4-A/4-B）、E:\SemMoE-ReID-Reports\asset_migration\ASSET_AUDIT.md，以及已完成的 E:\SemMoE-ReID-Reports\thesis_draft\chapters\ch03_visual_moe.md（保持符号、术语、引用格式与过渡风格一致）。

请使用 research-paper-writing 和 nature-writing 技能，严格按照已定版 OUTLINE_MASTER.md 第 4 章三级目录（4.1–4.5，目标 8,200 字，弹性区间 7,500–8,800 字）撰写中文硕士学位论文第 4 章完整 Markdown 初稿，保存到 E:\SemMoE-ReID-Reports\thesis_draft\chapters\ch04_semantic_guidance.md。

硬性要求：
1. 严守正式学术命名与双盲脱敏：正文、图题、表题统一使用“分谱语义引导框架”“多尺度专家视觉读出模块（MS-MoE）”，禁止出现 IDEA01/IDEA02 内部代号、实名及任何本地/远端路径，历史运行统一用脱敏归档编号；
2. 严守证据红线：清晰区分“设计职责（CMTF 训练期聚合后融合 / IMSG 检索期聚合前校正）”“远端审计可见调用链与资产”与“待补受控拆解”；表 4-1 严格标明为训练期间最佳验证（同时保留日志一位小数与改名两位小数来源，交代初始化继承路径与跳过键数 671/9 与 615/28）；表 4-2 如实呈现 MSVR310 同批次（第 30/60 轮）正向联合观察与两次仅文本负向观察；定性案例注明精选倾向及 MSVR310 同摄像头/同场景过滤差异；
3. 按 OUTLINE_MASTER.md 精确埋入 SLOT-CH4-MSVR-VIS、SLOT-CH4-B4、SLOT-CH4-B5 三个 HTML 注释回填锚点（不留空表，确保不补跑时正文逻辑自洽闭环）；
4. 现有 22 条文献用 [@bibtex_key] 引用，本章新增必引基础文献暂用 [@TBD_*] 占位并在文末附待核验清单，严禁编造文献字段；差值统一用“百分点（pp）”；
5. 完成后自查本章汉字数、公式符号与红线，更新 WRITING_STATUS.md 与 NEXT_PROMPTS.md 中的 Wave 3C 提示。
```

---

## Wave 3C · 起草第 5 章《检索可视化系统设计与实现》（规划 7,500 字）

```text
/goal 请先阅读 E:\SemMoE-ReID-Reports\thesis_draft\WRITING_STATUS.md、THESIS_BLUEPRINT.md（第5章部分）、ENGINEERING_ARCHITECTURE.md、ENGINEERING_VALIDATION_REPORT.md、ENGINEERING_WRITING_AND_FIGURE_HANDOFF.md 及 THESIS_EVIDENCE_TABLES_AND_FIGURES.md（表5-A、图5-A/B/C）。

请使用 research-paper-writing 技能，按照专业学位论文工程实践章的规范与蓝图三级目录（5.1–5.5），撰写第 5 章完整 Markdown 初稿，保存到 E:\SemMoE-ReID-Reports\thesis_draft\chapters\ch05_visualization_system.md。

严格要求：
1. 正文篇幅目标约 7,500 字，突出需求分析、四层架构（离线计算→本地归档→Python simple_server.py 服务→React 18/TS/Vite/Ant Design 交互）、核心接口契约与真实回环实测验收（EV1–EV6）；
2. 明确区分真实 PNG 文件读取与前端模拟交互（“进行检索/训练”本地假状态），单列 FastAPI 备选原型接口；
3. 精确使用已实测数据（836 组同名三谱样本/30 PID、主树 Top-1/5/10 覆盖 60/6/0 文件及 30/3/0 对、000258 四组 HTTP 200 及 SHA-256 核验、Top-10 404 缺件与切回 Top-1 恢复、同 PID 不同帧映射、独立 IDEA02 图集边界）；
4. 完成后更新 WRITING_STATUS.md。
```

---

## Wave 3D · 起草第 2 章《相关研究与技术基础》（规划 6,500 字）

```text
/goal 请先阅读 E:\SemMoE-ReID-Reports\thesis_draft\WRITING_STATUS.md、THESIS_BLUEPRINT.md（第2章部分）、LITERATURE_EVIDENCE_MATRIX.md、CLOSEST_PRIOR_WORK.md、references_expanded.bib，以及已完成的第 3–5 章草稿（用于统一术语、符号与评测口径）。

请使用 research-paper-writing 技能，按蓝图三级目录（2.1–2.5）撰写第 2 章完整 Markdown 初稿，保存到 E:\SemMoE-ReID-Reports\thesis_draft\chapters\ch02_related_work.md（目标约 6,500 字）。要求综述不只是罗列论文，而是紧扣“多模态三谱表示与 MambaPro 双路径、多尺度与专家融合差异轴、分谱文本接入与描述质量边界、检索可视化与离线工件服务”四条主线，自然引出第 3–5 章的工作。完成后更新 WRITING_STATUS.md。
```

---

## Wave 3E & 3F · 起草第 1 章绪论（4,500 字）、第 6 章总结与展望（2,500 字）及中英文摘要

```text
/goal 请先阅读 E:\SemMoE-ReID-Reports\thesis_draft\WRITING_STATUS.md、THESIS_BLUEPRINT.md（第1章、第6章及摘要规范）以及已完成的第 2–5 章草稿。

请使用 research-paper-writing 和 nature-writing 技能，严格基于第 2–5 章已落盘且有证据支撑的实际成果（严禁夸大或引入未证实主张），依次撰写：
1. E:\SemMoE-ReID-Reports\thesis_draft\chapters\ch01_introduction.md（约 4,500 字）
2. E:\SemMoE-ReID-Reports\thesis_draft\chapters\ch06_conclusion.md（约 2,500 字）
3. E:\SemMoE-ReID-Reports\thesis_draft\chapters\ch00_abstract.md（中文摘要约 600 字 + 对应英文 Abstract + 3–6 个中英文关键词）

完成后核对全文总字数与各章占比，并更新 WRITING_STATUS.md。
```

---

## Wave 4A · 参考文献汇总补齐与双盲字段交叉核验（22 → ≥40 篇）

> **目标**：汇总第 1–5 章全部 `[@TBD_*]` 待核验基础文献占位，利用已接入的 `thesis-paper-search` MCP + `research-lit` + `citation-crosscheck` 补齐真实文献（含国内高水平中文期刊 3–5 篇）并统一替换正文占位符。

```text
/goal 请先阅读 E:\SemMoE-ReID-Reports\thesis_draft\WRITING_STATUS.md、E:\SemMoE-ReID-Reports\thesis_draft\OUTLINE_MASTER.md（第七节文献总账）、E:\SemMoE-ReID-Reports\references.bib，以及 thesis_draft\chapters\ 下各章文末的“待核验新增基础文献占位清单”。

本轮目标：按湖南大学硕士学位论文要求（不少于 40 篇，其中外文不少于 10 篇），使用 thesis-paper-search MCP（search_arxiv / search_crossref / get_crossref_paper_by_doi）和 research-lit / citation-crosscheck 技能，在保留现有 22 条已核验文献的基础上，逐条检索并核验各章 [@TBD_*] 基础必引文献与国内高水平中文期刊文献（总计补足 20–24 篇）。

严格约束：
1. 仅向 MCP 发送公开检索词/标题/DOI，不外传任何本地论文稿或数据；
2. 严禁编造任何作者、年份、会议/期刊名或 DOI，每条新增 BibTeX 必须有可核验的一手出版源记录；
3. 交付物写入 E:\SemMoE-ReID-Reports\thesis_draft\references_expanded.bib 与 E:\SemMoE-ReID-Reports\thesis_draft\LIT_EXPANSION_LOG.md，并将各章正文中的 [@TBD_*] 批量替换为正式 BibTeX 键，最后更新 WRITING_STATUS.md。
```

---

## Wave 4B · 科研绘图与可编辑架构图专场

```text
/plan 请先阅读 E:\SemMoE-ReID-Reports\thesis_draft\WRITING_STATUS.md、THESIS_EVIDENCE_TABLES_AND_FIGURES.md 和 ENGINEERING_WRITING_AND_FIGURE_HANDOFF.md。

本轮目标：按正文图件清单，在 E:\SemMoE-ReID-Reports\thesis_draft\figures\ 下完成全部核心论文图件的制作与质检：
1. 使用 drawio-reconstruction 技能绘制可编辑 .drawio 并渲染高清预览：
   - 图 3-A：IDEA01 多尺度专家视觉读出与 AAM 分流架构图（标明 1D token 4/8/16 分组与 CLS 残差回注，不画修改 MA 扫描的箭头）；
   - 图 4-A：IDEA02 分谱文本缓存与阶段引导机制图（实线区分已核验入口，虚线区分 CMTF/IMSG 设计位置，视觉 MoE 标“可选”）；
   - 图 5-A / 图 5-B：检索可视化系统四层架构图与核心交互时序图。
2. 使用 nature-figure 技能（Python 脚本直接读取归档数据/日志，严禁硬编码编造）绘制并做视觉质检：
   - 图 3-B：12 次 seed 42 历史运行的“峰值轮 vs 固定第 60 轮”成对点图（区分 10 月/12 月批次并标明最大 2.0 pp 回落）。
3. 整理图 4-B（精选 Top-K 图组）与图 5-C（真实系统截图）的引用索引与统一中文图注清单 FIGURES_MANIFEST.md。

请先输出绘图清单与视觉方案供我确认，再逐图生成并检查渲染结果，最后更新 WRITING_STATUS.md。
```

---

## Wave 5 · 零先验独立审计、去 AI 腔润色与盲审模拟（务必开全新对话）

```text
/boost 请以完全独立的零先验审稿人视角，阅读 E:\SemMoE-ReID-Reports\thesis_draft\WRITING_STATUS.md、THESIS_EVIDENCE_FINALIZATION.md、THESIS_EVIDENCE_TABLES_AND_FIGURES.md、ENGINEERING_VALIDATION_REPORT.md，以及 thesis_draft\chapters\ 下的全部章节草稿和 references_expanded.bib。

请依次执行三项审查：
1. 使用 paper-claim-audit 技能：逐章核对正文和表格中的每一个数值、差值（百分点）、轮次、配置项、数据集过滤协议与主张边界是否 100% 匹配原始证据，列出所有偏差或过强表述；
2. 使用 pre-submission-reviewer 技能：从宏观逻辑、湖南大学专硕格式规范、中文学术表达、图表一致性与潜在答辩追问五个维度出具带严重级别（CRITICAL / MAJOR / MINOR）的审稿意见；
3. 输出 E:\SemMoE-ReID-Reports\thesis_draft\audits\PRE_SUBMISSION_REVIEW.md，并基于审查结果用 nature-polishing 技能对问题段落给出可直接落地的精修版本（先列修改清单，经我确认后批量落盘）。
```

---

## Wave 6 · 正式迁移至湖南大学 `hnuthesis` LaTeX 模板

```text
/plan 请先阅读 E:\SemMoE-ReID-Reports\thesis_draft\WRITING_STATUS.md、THESIS_BLUEPRINT.md（模板与格式部分）以及本地模板目录 E:\SemMoE-ReID-Reports\research_harness\sources\hnuthesis 的 README 与 cls 配置。

请使用 paper-write 技能，在 E:\SemMoE-ReID-Reports\thesis_draft\hnuthesis_build\ 下搭建独立的湖南大学专业硕士 LaTeX 工程（不修改 sources\hnuthesis 原目录），将已通过审计的 ch00–ch06 Markdown 正文、figures 图件与 references_expanded.bib 规范转换为 LaTeX 源文件，并核对专业学位封面字段、图表目录、参考文献样式与本地编译环境（如缺少 XeLaTeX/latexmk 请列出精确安装或 Tectonic 编译步骤由我协助）。
```
