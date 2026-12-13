# 参考文献扩充与一手核验追踪台账（LIT_EXPANSION_LOG）

- **任务目标**：在严格“零编造、全一手核验”与数据安全红线（仅向公开检索源发送公开关键词/标题/作者/DOI）下，将参考文献库由既有 22 条安全扩充至 **46 条**，全面满足湖南大学硕士学位论文“总数 ≥ 40 篇、外文 ≥ 10 篇，且覆盖国内高水平中文期刊文献”的规范要求。
- **执行日期**：2026-12-12
- **主用与辅助技能**：
  - `research-lit`（`C:\Users\LENOVO\.gemini\config\plugins\thesis-writing-suite\skills\research-lit\SKILL.md`）
  - `citation-crosscheck`（`C:\Users\LENOVO\.gemini\config\plugins\thesis-writing-suite\skills\citation-crosscheck\SKILL.md`）
- **外部公开检索工具**：
  - `thesis-writing-suite_thesis-paper-search` MCP（`search_crossref` 成功返回一手 DOI 元数据；注：`search_arxiv` 在本次调用中返回空结果，已按 `research-lit` D2 降级规范无缝切换至 Crossref + 公开出版商/官网/arXiv 网页检索完成双重交叉核验）
  - `search_web`（仅发送公开标题、作者、DOI、官方期刊站点检索词，未发送任何本地论文稿件或实验数据）
- **交付文件**：
  - 扩充后完整书目库：`E:\SemMoE-ReID-Reports\thesis_draft\references_expanded.bib`（前 22 条与 `E:\SemMoE-ReID-Reports\references.bib` 逐字节完全一致，未改任何原有键名；后 24 条为本次新增一手核验条目）
  - 本追踪台账：`E:\SemMoE-ReID-Reports\thesis_draft\LIT_EXPANSION_LOG.md`

---

## 一、规模与结构统计总览

| 统计维度 | 既有保留（`references.bib`） | 本次新增核验 | 扩充后总计 | 湖大硕士规范要求 | 达标状态 |
|---|---:|---:|---:|---|---|
| **参考文献总数** | 22 | 24 | **46** | ≥ 40 篇（目标 42–46 篇） | 达标 |
| **外文文献数** | 22 | 20 | **42** | ≥ 10 篇 | 达标 |
| **中文顶刊文献数** | 0 | 4 | **4** | 3–5 篇国内高水平中文期刊 | 达标 |
| **同行评审期刊/顶会** | 18 | 22 | **40** | 区分同行评审与预印本 | 已区分标注 |
| **arXiv / OpenReview 预印本** | 4 | 2 | **6** | 如实标注 `@misc` 与预印本说明 | 已如实标注 |

> **双盲核验口径诚实声明（遵循 `citation-crosscheck/SKILL.md`）**：
> 1. 本次扩充为从零经一手来源（Crossref DOI、PMLR、JMLR、OpenReview、NeurIPS Proceedings、arXiv、国内期刊官网）建库并对关键字段（作者集合与顺序、年份、期刊/会议、卷期页码、DOI/arXiv ID）执行多源交叉比对，**不等同于**隔离独立 Agent B 签发 `blind:true` 的终稿提交前双盲审计；正式终稿提交前（Wave 4A）仍可基于 `references_expanded.bib` 配合 `cx_verify.py` 对实际正文 `\cite` 集合执行终审双盲核验。
> 2. 交叉核验过程中主动发现并纠正了 3 处高频易错字段：
>    - **MSVR310**：arXiv 预印本（2022, `2208.00632`）已正式发表于 *Information Fusion* 2023 年第 100 卷（文章号 `101901`），正式发表题名为 *Cross-directional consistency network with adaptive layer normalization for multi-spectral vehicle re-identification and a high-quality benchmark*，6 位作者含末作 Jixin Ma（`10.1016/j.inffus.2023.101901`）；
>    - **INSPI**：通过 Crossref DOI `10.1007/978-3-032-36984-0_31` 与 DBLP `conf/eccv/ZhouWXZSPW26` 双源核实精确作者顺序为 `Weixiang Zhou, Yuhao Wang, Xingguo Xu, Weizhen Zhou, Zhixun Su, Jinshan Pan, Cong Wang`（ECCV 2026 LNCS，pp. 567–584），避免了非正式页面中的作者重排风险；
>    - **《多源数据行人重识别研究综述》**：经《自动化学报》官网（`aas.net.cn`）核实准确页码为 `1869--1884`（非初检摘要中混淆的 `1803--1819`），并补齐全部 6 位作者与 DOI `10.16383/j.aas.c190278`。

---

## 二、既有 22 条保留清单（原样保留，键名与内容零改动）

`zheng2021pfnet`、`wang2024top`、`zhang2024editor`、`wang2025mambapro`、`wang2025demo`、`feng2025mfrnet`、`qi2026fuse`、`xia2026trim`、`wang2025idea`、`li2026next`、`li2023clipreid`、`hu2024tvilfm`、`zhou2019osnet`、`yu2025wtsf`、`li2026icpl`、`zhou2026prism`、`zhou2026dsgm`、`ding2026ctrl`、`baltrusaitis2019survey`、`peng2026dgvr`、`li2026lamp`、`su2026ccl`。

---

## 三、本次新增 24 条文献一手核验对照表

| 序号 | BibTeX Key | 标题 | 一作 / 年份 | 期刊 / 会议（出版类型） | 一手核验来源（DOI / arXiv / 官网） | 归属章节与引用角色 | 交叉核验结论 |
|---:|---|---|---|---|---|---|---|
| 1 | `li2020rgbnt100` | Multi-Spectral Vehicle Re-Identification: A Challenge | Hongchao Li / 2020 | AAAI 2020, Vol. 34, No. 7, pp. 11345–11353（顶会） | Crossref DOI `10.1609/aaai.v34i07.6796` | 第 1、2、4 章：RGBNT100 三谱车辆基准数据集与 HAMNet 原始出处 | **MATCH** |
| 2 | `zheng2023msvr310` | Cross-directional consistency network with adaptive layer normalization for multi-spectral vehicle re-identification and a high-quality benchmark | Aihua Zheng / 2023 | Information Fusion, Vol. 100, 101901（顶刊） | Crossref DOI `10.1016/j.inffus.2023.101901` + arXiv `2208.00632` | 第 1、2、4 章：MSVR310 跨视角/跨时间三谱车辆基准原始出处 | **MATCH** *(已升级至期刊正式版；与 2022 arXiv 预印本属同一工作)* |
| 3 | `dosovitskiy2021vit` | An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale | Alexey Dosovitskiy / 2021 | ICLR 2021（顶会） | OpenReview `YicbFdNTTy` + arXiv `2010.11929` | 第 1、2、3 章：Vision Transformer（ViT）图像块序列编码与 CLS token 奠基 | **MATCH** |
| 4 | `radford2021clip` | Learning Transferable Visual Models From Natural Language Supervision | Alec Radford / 2021 | ICML 2021, PMLR Vol. 139, pp. 8748–8763（顶会） | PMLR `v139/radford21a` + arXiv `2103.00020` | 第 1、2、3、4 章：共享 CLIP 视觉与文本双编码器预训练基石 | **MATCH** |
| 5 | `gu2024mamba` | Mamba: Linear-Time Sequence Modeling with Selective State Spaces | Albert Gu / 2024 | COLM 2024（顶会） | OpenReview `AL1fq05o7H` + arXiv `2312.00752` | 第 1、2、3 章：选择性状态空间模型（SSM / Mamba）线性序列建模基石 | **MINOR** *(正式会议版为 COLM 2024，保留 2023 arXiv ID `2312.00752`)* |
| 6 | `liu2024vmamba` | VMamba: Visual State Space Model | Yue Liu / 2024 | NeurIPS 2024, Vol. 37, pp. 103031–103063（顶会） | Crossref DOI `10.52202/079017-3273` + NeurIPS 官网 + arXiv `2401.10166` | 第 2、3 章：二维选择性扫描（SS2D）视觉状态空间架构，直接支撑 MambaPro 的 `MM_SS2D` | **MATCH** |
| 7 | `he2016resnet` | Deep Residual Learning for Image Recognition | Kaiming He / 2016 | CVPR 2016, pp. 770–778（顶会） | Crossref DOI `10.1109/CVPR.2016.90` | 第 2、3 章：残差恒等连接原理，支撑 MS-MoE 的 CLS 残差回注设计 | **MATCH** |
| 8 | `ye2022survey` | Deep Learning for Person Re-Identification: A Survey and Outlook | Mang Ye / 2022 | IEEE TPAMI, Vol. 44, No. 6, pp. 2872–2893（顶刊） | Crossref DOI `10.1109/TPAMI.2021.3054775` | 第 1、2 章：深度目标重识别任务定义、跨模态挑战与评估指标权威综述 | **MATCH** |
| 9 | `he2021transreid` | TransReID: Transformer-based Object Re-Identification | Shuting He / 2021 | ICCV 2021, pp. 14993–15002（顶会） | Crossref DOI `10.1109/ICCV48922.2021.01474` | 第 2、3 章：纯 Transformer 目标重识别与相机/视角嵌入（SIE）原始出处 | **MATCH** |
| 10 | `luo2019bag` | Bag of Tricks and a Strong Baseline for Deep Person Re-Identification | Hao Luo / 2019 | CVPRW 2019, pp. 1487–1495（顶会研讨会） | Crossref DOI `10.1109/CVPRW.2019.00190` | 第 2、3 章：BNNeck 结构与 ID/Triplet 联合训练强基线原始出处 | **MATCH** |
| 11 | `hermans2017triplet` | In Defense of the Triplet Loss for Person Re-Identification | Alexander Hermans / 2017 | arXiv preprint（预印本） | arXiv `1703.07737` / DOI `10.48550/arXiv.1703.07737` | 第 2、3 章：Batch-Hard 难样本挖掘三元组度量学习损失原始出处 | **MATCH** *(预印本已明确标注 `@misc`)* |
| 12 | `shazeer2017moe` | Outrageously Large Neural Networks: The Sparsely-Gated Mixture-of-Experts Layer | Noam Shazeer / 2017 | ICLR 2017（顶会） | OpenReview `B1ckMDqlg` + DBLP + arXiv `1701.06538` | 第 2、3 章：条件门控混合专家（MoE）与专家负载不均衡问题奠基 | **MATCH** |
| 13 | `fedus2022switch` | Switch Transformers: Scaling to Trillion Parameter Models with Simple and Efficient Sparsity | William Fedus / 2022 | JMLR, Vol. 23, No. 120, pp. 1–39（顶刊） | JMLR `v23/21-0998` + arXiv `2101.03961` | 第 2、3 章：稀疏单专家路由、负载均衡辅助损失与专家坍缩机制分析 | **MATCH** |
| 14 | `zhou2026inspi` | Incentive Noise and Structural Prior Infusion for Multi-modal Object Re-Identification | Weixiang Zhou / 2026 | ECCV 2026, LNCS, pp. 567–584（顶会） | Crossref DOI `10.1007/978-3-032-36984-0_31` + DBLP `conf/eccv/ZhouWXZSPW26` | 第 2、4 章：2026 年语义引导多模态 ReID 最新近邻（正激励噪声与结构先验注入） | **MATCH** |
| 15 | `li2023blip2` | BLIP-2: Bootstrapping Language-Image Pre-training with Frozen Image Encoders and Large Language Models | Junnan Li / 2023 | ICML 2023, PMLR Vol. 202, pp. 19730–19742（顶会） | PMLR `v202/li23q` + arXiv `2301.12597` | 第 2、4 章：冻结编码器与大语言模型桥接的开源 VLM 图像描述生成代表 | **MATCH** |
| 16 | `liu2023llava` | Visual Instruction Tuning | Haotian Liu / 2023 | NeurIPS 2023, Vol. 36, pp. 34892–34916（顶会） | Crossref DOI `10.52202/075280-1516` + NeurIPS 官网 + arXiv `2304.08485` | 第 2、4 章：视觉指令微调大视觉语言模型（LLaVA）代表，支撑开放属性描述范式 | **MATCH** |
| 17 | `wang2024qwen2vl` | Qwen2-VL: Enhancing Vision-Language Model's Perception of the World at Any Resolution | Peng Wang / 2024 | arXiv preprint（预印本） | arXiv `2409.12191` / DOI `10.48550/arXiv.2409.12191` | 第 2、4 章：支持任意分辨率视觉感知的代表性开源多模态大模型，支撑离线分谱文本生成 | **MATCH** *(预印本已明确标注 `@misc`)* |
| 18 | `vandermaaten2008tsne` | Visualizing Data using t-SNE | Laurens van der Maaten / 2008 | JMLR, Vol. 9, No. 86, pp. 2579–2605（顶刊） | JMLR `v9/vandermaaten08a` | 第 2、3 章、附录 B：高维嵌入特征降维聚类可视化（t-SNE）原始出处 | **MATCH** |
| 19 | `muhammad2020eigencam` | Eigen-CAM: Class Activation Map using Principal Components | Mohammed Bany Muhammad / 2020 | IJCNN 2020, pp. 1–7（国际会议） | Crossref DOI `10.1109/IJCNN48605.2020.9206626` | 第 2、3 章、附录 B：无梯度主成分类激活热图（Eigen-CAM）原始出处 | **MATCH** |
| 20 | `hohman2019visual` | Visual Analytics in Deep Learning: An Interrogative Survey for the Next Frontiers | Fred Hohman / 2019 | IEEE TVCG, Vol. 25, No. 8, pp. 2674–2693（顶刊） | Crossref DOI `10.1109/TVCG.2018.2843369` | 第 2、5 章：深度学习模型交互式可视分析与结果诊断系统设计权威综述 | **MATCH** |
| 21 | `wu2022crossmodal` | 面向跨模态行人重识别的单模态自监督信息挖掘 | 吴岸聪 / 2022 | 《中国图象图形学报》, 27(10): 2843–2859（中文权威期刊） | 《中国图象图形学报》官网 (`cjig.cn`) + DOI `10.11834/jig.211050` | 第 1、2 章：国内跨模态（可见光-红外）行人重识别代表性研究 | **MATCH** |
| 22 | `ye2020multisource` | 多源数据行人重识别研究综述 | 叶钰 / 2020 | 《自动化学报》, 46(9): 1869–1884（CCF-A 类中文顶刊） | 《自动化学报》官网 (`aas.net.cn`) + DOI `10.16383/j.aas.c190278` | 第 1、2 章：国内多源/多模态行人重识别系统综述 | **MATCH** |
| 23 | `yin2024crossmodal` | 面向跨模态检索的查询感知双重对比学习网络 | 尹梦冉 / 2024 | 《软件学报》, 35(5): 2120–2132（CCF-A 类中文顶刊） | 《软件学报》官网 (`jos.org.cn`) + DOI `10.13328/j.cnki.jos.007021` | 第 2、4 章：国内跨模态视觉-文本对比学习与查询感知融合代表性研究 | **MATCH** |
| 24 | `liu2020visdl` | 深度学习驱动的可视化 | 刘灿 / 2020 | 《计算机辅助设计与图形学学报》, 32(10): 1537–1548（CCF-A 类中文顶刊） | 《计算机辅助设计与图形学学报》官网 (`jcad.cn`) + DOI `10.3724/SP.J.1089.2020.18492` | 第 2、5 章：国内深度学习可视化与交互可视分析权威综述 | **MATCH** |

---

## 四、BibTeX 语法与完整性自动校验结果

经 PowerShell 确定性解析脚本逐条校验 `E:\SemMoE-ReID-Reports\thesis_draft\references_expanded.bib`，实测结果如下：
- **原 22 条原样保留校验**：前 22 条与 `E:\SemMoE-ReID-Reports\references.bib` 统一换行后逐字符前缀完全匹配（**PASS**）；
- **条目规模统计**：总条目数 **46**（外文 **42** 条，中文 **4** 条）；
- **结构与语法校验**：重复键名 **0**、括号配对异常 **0**、必备字段（`title`/`author`/`year` 及对应 `journal`/`booktitle`）缺失 **0**（**ALL BIBTEX INTEGRITY CHECKS PASSED**）；
- **未执行项如实说明**：本会话默认 shell `PATH` 未配置可用 Python 解释器，故未运行 `cx_verify.py` 外部脚本；`cx_verify.py` 确定性门控（含孤立 Agent B 双盲审计）建议在 Wave 4A 终稿全量 `\cite` 集合锁定后于已激活 Python 环境中统一执行。

---

### 总控补充一手核验记录（2026-12-12，Crossref 补齐 3 条，总库升级至 **49 篇**：外文 45 篇 + 中文高水平期刊 4 篇）

| BibTeX Key | 一作 / 年份 | 题名与出处 | 一手核验标识 | 引用章节与角色 | 结论 |
|---|---|---|---|---|---|
| `cover2006elements` | Thomas M. Cover / 2006 | *Elements of Information Theory* (2nd ed., Wiley) | Crossref DOI `10.1002/047174882X` / ISBN `978-0-471-24195-9` | 第 4 章 4.1.1（数据处理不等式与条件互信息） | MATCH |
| `fielding2002rest` | Roy T. Fielding / 2002 | Principled Design of the Modern Web Architecture (*ACM TOIT*, 2(2):115–150) | Crossref DOI `10.1145/514183.514185` | 第 5 章 5.2.1（REST 分层解耦 HTTP 架构设计） | MATCH |
| `zheng2024imlp` | Yantong Zheng / 2024 | The Idealized Machine Learning Pipeline (IMLP) for Advancing Reproducibility in Machine Learning (*ACM REP 2024*, pp. 110–120) | Crossref DOI `10.1145/3641525.3663630` | 第 5 章 5.0 / 5.1.2（机器学习可复现离线研究工件归档规范） | MATCH |
