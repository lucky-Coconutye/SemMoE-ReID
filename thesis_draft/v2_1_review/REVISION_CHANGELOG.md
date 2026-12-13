# V2.1 送审稿改动清单

2026-12-13 · 独立修订稿

| 位置 | 本轮改动 | 核验依据 |
|---|---|---|
| 摘要、绪论、结论 | 两项算法和一项工程实践各有清楚的任务、方法和结果。压缩项目内部编号和后续实验计划。中英文摘要分别成页。 | [中英文摘要](chapters/abstract.tex) · [绪论](chapters/ch01_introduction.tex) · [总结与展望](chapters/ch06_conclusion.tex) |
| 第 2 章表 2-1 | RGBNT100 由旧稿的“600 ID（300 训 / 300 测）”核正为 **100 辆，50 训 / 50 测**。补全训、查、库样本量 8,675 / 1,715 / 8,575。MSVR310 保留 310 辆，写明 155 训 / 155 测，并以视角表述采集设置。 | [RGBNT100 原论文](https://ojs.aaai.org/index.php/AAAI/article/download/6796/6650#page=4) · [MSVR310 原论文](https://arxiv.org/html/2208.00632) · [第 2 章](chapters/ch02_related_work.tex) |
| 第 2 章表 2-2 | 将原来的高浮动体拆为同号续表并重复表头，补入 STMI 的机制对照。两页均保留页码净空。 | [STMI 原论文](https://arxiv.org/abs/2603.00695) · [发表元数据](https://dblp.org/rec/conf/aaai/XuLZGCWLZ26.html) |
| 第 1、3 章基线 | A 的第 60 轮为 75.2% mAP / 80.1% Rank-1，B 的第 48 轮为 74.9% / 80.1%。保留公开 MambaPro 参考，分开报告各运行和选轮口径。 | [A 原日志](../../experiment_registry/evidence/remote/autodl-fs/data/AboutReid/results/experiments_by_features/RGBNT201/Baseline/experiment_20251015_225449/logs/train_log.txt#L1054) · [B 原日志](../../experiment_registry/evidence/remote/autodl-fs/data/AboutReid/results/experiments_by_features/RGBNT201/Baseline/experiment_20251015_232520/logs/train_log.txt#L874) |
| 第 3 章结果 | 先写 CLS 残差、偏移均值与尺度嵌套，再报告 RGBNT201 峰值、固定轮与复跑。对历史尺度排序和末批 TIR 权重使用观察性表述。 | [证据表](../../THESIS_EVIDENCE_TABLES_AND_FIGURES.md#L7) · [复跑数据来源](../figures/fig3_2_replay_source_data.csv) |
| 第 4 章公式及结果 | 式（4-2）将条件互信息的一般形式写为非负，把严格为正保留为可检验条件。式（4-6）采用模型实际传入的通用文本表示，和图 4-1 的虚线阶段接口一致。保留三库最佳验证、RGBNT201 两个系数并列和 MSVR310 两负一正配置差异。 | [第 4 章](chapters/ch04_semantic_guidance.tex) · [结果证据](../../THESIS_EVIDENCE_TABLES_AND_FIGURES.md#L45) · [缓存及版本审计](../../asset_migration/ASSET_AUDIT.md#L54) |
| 第 5 章实证 | 以离线生成、归档、HTTP 与交互四层组织，围绕真实样本、角色切换、缺件恢复和摘要校验写成果。表 5-2、图 5-3 和表 5-3 跟随对应论述。保留本地测量和单次浏览器操作的口径。 | [工程验收](../../ENGINEERING_VALIDATION_REPORT.md) · [第 5 章](chapters/ch05_visualization_system.tex) |
| 论文配图 | 接入原生 Draw.io 审阅版图 3-1、4-1、5-1。按相同样式补齐 1-1、2-1 和 5-2。B-3 采用三列两行的 EigenCAM 审阅 PDF 并设置高度上限。 | [可编辑 Draw.io 源](figures/src_drawio) · [前一轮图件依据](../figures/FIGURE_PRODUCTION_REVIEW.md) |
| 参考与排版 | 将可映射的图表、公式文字引用转换为 LaTeX 自动引用。新增 STMI 后 55 条引用键均可匹配。保持湖南大学模板和 blind 选项。 | [编译入口](main.tex) · [本地构建说明](BUILD_REVIEW.md) |

## 章节反向提纲

- 摘要与绪论。任务和 000279 真实查询引出外观歧义，三项工作分别落在第 3、4、5 章。
- 第 3 章。设计与前向路径、算子性质、同轮结果及复跑、章节结论。以问题、设计、证据组织技术段。
- 第 4 章。图像派生语义的条件、离线缓存与接入、所选峰值、同批次对照、定性案例、作用条件。以结果作为解释起点。
- 第 5 章。工程需求、四层架构、交互路径、回环验收与扩展。工程有效性由已验收的行为说明。
- 第 6 章。三项已完成成果先于边界与展望。配对控制和图件溯源作为后续验证任务。

## 写作 Skill 的证据回查

| 论文表述 | 证据 | 结论 |
|---|---|---|
| MS-MoE 将多尺度摘要用于 CLS 残差，同时保留 patch 扫描 | 卷积、门控、CLS 回注、AAM 入口的源码链与图 3-1 | 结构对应实现。 [模块源码](E:/MambaProReid/AboutReid/modeling/make_model.py:309) · [AAM](E:/MambaProReid/AboutReid/modeling/fusion_part/AAM.py:27) |
| 两条三尺度归档达到 80.8% / 85.3% 与 80.5% / 84.6%，同种子复跑存在选轮差异 | 表 3-1、3-2、图 3-2 和相应日志 | 支持已记录配置的表现。 [表图证据](../../THESIS_EVIDENCE_TABLES_AND_FIGURES.md) |
| 离线缓存和阶段接口可支持语义配置的研究，三个基准结果及 MSVR310 同批次差异可报告 | 缓存与权重审计、表 4-1、4-2 | 配置结果已核对，逐谱实际取键和单模块贡献仍待核对。 [证据定版](../../THESIS_EVIDENCE_FINALIZATION.md) |
| 可视化系统支持浏览、切换、文件一致性和缺件恢复 | 表 5-2、5-3，端到端既有日志与截图 | 支持所测本地快照的功能。 [运行验证](../../ENGINEERING_VALIDATION_REPORT.md) |

写作自审检查了贡献位置、文本清晰、实验强度、评价覆盖和设计依据；修订后的主要证据范围见表。涉及同配方归因、权重版本和语义实际取键的问题保留于结论与独立复审记录。科研工程、原总稿和既有证据文件均保留，本轮未启动新训练或评估。
