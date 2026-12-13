# 零先验论文数据与主张独立审计报告（CLAIM_AUDIT_REPORT）

## 1. 审计元信息与独立性声明

| 审计字段 | 记录值 |
|---|---|
| **审计日期** | 2026-12-12 |
| **主用规范** | `paper-claim-audit`（零先验论文数字与证据一致核查协议） |
| **审计者身份** | 独立零先验（Zero-Context）子代理（未参与 `ch00`–`ch06` 任何起草与修改） |
| **独立性声明** | `review_independence: same-family-subagent / zero-context`；`acceptance_status: provisional`（同系列模型独立上下文审查，**不伪装为跨模型家族外部审阅**） |
| **被审全稿** | `ch00_abstract.md`、`ch01_introduction.md`、`ch02_related_work.md`、`ch03_visual_moe.md`、`ch04_semantic_guidance.md`、`ch05_visualization_system.md`、`ch06_conclusion.md`、`references_expanded.bib` |
| **原始证据基准（Ground Truth）** | `THESIS_EVIDENCE_FINALIZATION.md`、`THESIS_EVIDENCE_TABLES_AND_FIGURES.md`、`ENGINEERING_VALIDATION_REPORT.md`、`ENGINEERING_064_RUNTIME.json`、`RESULTS_ANALYSIS.md`、`asset_migration/ASSET_AUDIT.md`、`LITERATURE_EVIDENCE_MATRIX.md`，以及本地只读源码与镜像原始训练日志（`solver/scheduler_factory.py`、`layers/moe_loss.py`、`modeling/fusion_part/multi_scale_moe.py`、`backend/simple_server.py`、`frontend/src/...`、`train_log.txt`） |
| **总体裁决（Verdict）** | **WARN（`config_code_mismatch_detected` — 核心实验指标、算术差值、参数量、字节数与 C01–C11/EV1–EV6 主张边界高度忠实，但检出 1 项贯穿第 3、4 章的学习率调度器配置-源码错配及若干口径微瑕，修正后可达 PASS）** |

---

## 2. 分级问题总览（CRITICAL / MAJOR / MINOR）

| 严重级别 | 数量 | 核心概要 |
|---|---:|---|
| **CRITICAL** | **0** | 未发现任何指标虚增（number inflation）、跨轮拼接最高值、伪造因果净增益、隐瞒负向结果或虚构实测数据等严重学术不端/失实问题。 |
| **MAJOR** | **2** | ① **学习率调度器配置与源码错配**（将未被 `CosineLRScheduler` 消费的 YAML 字段 `SOLVER.STEPS` 误写为“衰减节点 (40,70)/(30,50)”并在第 3 章据此作出不成立的收敛归因 `ch03:L254,L255,L306`、`ch04:L159`）；② **表 2-1 数据集划分子集口径需澄清**（MSVR310“语义缓存测 1,055 组”易被误解为 query+gallery 总数，未列明 `query3 591 组 / gallery 1,055 组` 与 RGBNT100 `300 训 / 300 测`）。 |
| **MINOR** | **5** | ① 第 3 章式 (3-8) 多样性损失未注明因缺少 $1/B$ 归一化而随批大小线性缩放；② 第 3 章门控日志 `[0.92, 0.05, 0.04]` / `[0.36, 0.34, 0.31]` 加和为 `1.01` 未加两位小数舍入尾差注记；③ 跨章聚合符号微异（`ch02:L74` 的 $\mathrm{LinearRed}^{(m)}$/$F_{\text{AAM}}$ vs `ch03:L122-127` 的 $\mathrm{LinearRed}_m$/$F_{\text{fuse}}$ vs `ch04:L70` 的 $F_{\text{AAM}}$）；④ 第 5 章 `ch05:L98` 文件体积近似区间（“3–11 KB / 420 KB–1.04 MB”）未标明十进制单位（实测 2,794–11,182 B 与 424,775–1,039,157 B）；⑤ 第 5 章表 5-3 两行中位数保留两位小数后同显 `15.37`（原值 `15.372 ms` 与 `15.365 ms`，属标准四舍五入但建议保留三位小数或加注以示区分）。 |

---

## 3. 详细问题清单与精确修复方案

### [MAJOR-01] 学习率调度器配置与源码错配，并导致第 3 章训练动态归因失准（`config_mismatch`）
- **定位（共 6 处）**：
  - `ch03_visual_moe.md:L239`：“学习率衰减节点”
  - `ch03_visual_moe.md:L254`：“衰减节点 `(40, 70)`”
  - `ch03_visual_moe.md:L255`：“衰减节点 `(30, 50)`”
  - `ch03_visual_moe.md:L274`：“调度节点”
  - `ch03_visual_moe.md:L306`：“**第 30 轮首次衰减后稳定进入 78.17% 附近平台**”
  - `ch04_semantic_guidance.md:L159`：“**第 30/50 轮衰减**”
- **原始源码与日志证据**：
  1. `E:\MambaProReid\AboutReid\train_net.py:230` 调用 `create_scheduler(cfg, optimizer)`；
  2. `E:\MambaProReid\AboutReid\solver\scheduler_factory.py:7-28` 始终实例化 `CosineLRScheduler(optimizer, t_initial=num_epochs, lr_min=0.001*BASE_LR, warmup_lr_init=0.01*BASE_LR, warmup_t=cfg.SOLVER.WARMUP_ITERS, t_in_epochs=True)`，**全程未读取 `cfg.SOLVER.STEPS`**；
  3. `Baseline A` 原始日志（`experiment_20251015_225449/logs/train_log.txt`）实测 `Base Lr`：Epoch 1 `3.81e-05` → Epoch 10 `3.27e-04` → Epoch 30 `1.75e-04` → Epoch 39 `9.58e-05` → Epoch 40 `8.78e-05` → Epoch 41 `8.00e-05` → Epoch 60 `3.50e-07`（平滑余弦退火，第 40 轮无阶跃衰减）；
  4. `MSVR310 Joint` 原始日志（`msvr310_idea01_idea02_w0005/mambapro_45.54_20260617_155451/train_log.txt`）实测 `Base Lr`：Epoch 29 `1.84e-04` → Epoch 30 `1.75e-04` → Epoch 31 `1.66e-04` → Epoch 49 `2.86e-05` → Epoch 50 `2.38e-05` → Epoch 51 `1.94e-05` → Epoch 60 `3.50e-07`（平滑余弦退火，第 30/50 轮无阶跃衰减）。
- **问题本质**：撰写时直接抄录了 YAML 打印快照中的遗留字段 `SOLVER.STEPS`，未对照实际生效的 `CosineLRScheduler` 代码与逐轮学习率日志，进而在 `ch03:L306` 将第 30 轮出现 78.17% 平台归因于不存在的“第 30 轮首次衰减”。
- **修改方案**：
  - `ch03:L254` 将“线性预热 10 轮、权重衰减 $10^{-4}$、衰减节点 `(40, 70)`”改为“线性预热 10 轮后余弦退火（终点 $10^{-3}\times\text{BASE\_LR}$；配置文件所载 `STEPS=(40, 70)` 未被余弦调度器消费）、权重衰减 $10^{-4}$”；
  - `ch03:L255` 同步改为“线性预热 20 轮后余弦退火（配置所载 `STEPS=(30, 50)` 未被消费）、权重衰减 $5\times10^{-4}$”；
  - `ch03:L239`、`L274` 将“学习率衰减节点/调度节点”改为“学习率预热轮数与退火调度”；
  - `ch03:L306` 将“第 30 轮首次衰减后稳定进入 78.17% 附近平台”改为“进入余弦退火中段后，第 30 轮平均 mAP 升至 78.17% 附近平台”；
  - `ch04:L159` 将“第 30/50 轮衰减”改为“余弦退火调度（10 轮线性预热，终点 $3.5\times10^{-7}$；配置中 `STEPS=(30, 50)` 未生效）”。

### [MAJOR-02] 表 2-1 数据集划分口径存在潜在歧义（`ambiguous_mapping`）
- **定位**：`ch02_related_work.md:L38-39`（表 2-1 第 2–3 行）
- **正文表述**：
  - RGBNT100：“车辆；600 ID，8 摄像头 | 独立训/查/库目录；语义缓存覆盖训 8,675 组、测 8,575 组”
  - MSVR310：“车辆；310 ID，8 摄像头，多时段/多场景 | 独立训/查（`query3`）/库目录；语义缓存覆盖训 1,032 组、测 1,055 组”
- **证据对照**：`ASSET_AUDIT.md:56` 确切记录三库语义缓存条目数为 RGBNT201 `3,951/836`、RGBNT100 `8,675/8,575`、MSVR310 `1,032/1,055`（数值本身 `exact_match`）；但 `EXPERIMENT_EXECUTION_HANDOFF.md:12` 明确记录 MSVR310 本地目录结构为 `train 1,032 三谱、query3 591、gallery 1,055`（查询集 591 组为图库集 1,055 组的子集）。仅写“测 1,055 组”容易让外审专家误判为 `query + gallery` 总量。此外 RGBNT100 建议补齐 `300 训 / 300 测` 以与 RGBNT201 `171 训 / 30 测` 保持列内对齐。
- **修改方案**：在表 2-1 中将 RGBNT100 补写为“600 ID（300 训 / 300 测），8 摄像头”，将 MSVR310 补写为“本地配对目录训 1,032 组、查（`query3`）591 组、库 1,055 组；语义缓存覆盖训 1,032 组、测（图库侧）1,055 组”。

### [MINOR-01] 式 (3-8) 多样性损失未注记批大小缩放特性
- **定位**：`ch03_visual_moe.md:L102-106`
- **核验结论**：正文式 (3-8) $C = \tilde{W}^\top \tilde{W}$ 与 `E:\MambaProReid\AboutReid\layers\moe_loss.py:114-119` 逐行一致（`exact_match`）。但代码中对行做 $L_2$ 归一化（`dim=1`）后直接求 `W_norm.t() @ W_norm`，未除以批大小 $B$，导致 $\mathcal{L}_{\text{div}}$ 量级随 $B$ 线性放大。建议在 L106 后加一句技术注记，可显著提升方法剖析严谨度。

### [MINOR-02] 门控权重日志打印值加和为 1.01 缺少舍入尾差说明
- **定位**：`ch03_visual_moe.md:L316`
- **正文表述**：`Archive-MS3-A` 第 40 轮 `[0.92, 0.05, 0.04]`（和为 1.01）、`Archive-MS3-B` 第 5 轮 `[0.36, 0.34, 0.31]`（和为 1.01）。
- **核验结论**：经查原始日志 `experiment_20251013_110028/logs/train_log.txt:365` 与 `train_20251212_041513.log:205`，日志打印即精确为此数值（`exact_match`），系两位小数格式化四舍五入所致。建议加括号说明“（原始日志保留两位小数，存在 ±0.01 舍入尾差）”，避免挑剔评委误以为计算错误。

### [MINOR-03] 跨章聚合特征与降维层符号微小不统一
- **定位**：`ch02_related_work.md:L74` vs `ch03_visual_moe.md:L122-127` vs `ch04_semantic_guidance.md:L65, L70`
- **核验结论**：第 2 章记 $\mathrm{LinearRed}^{(m)}$（上标，公式内略去 `LayerNorm`）与 $F_{\text{AAM}}$；第 3 章记 $\mathrm{LinearRed}_m(\mathrm{LayerNorm}(\dots))$（下标，显式写出 `LayerNorm`）与 $F_{\text{fuse}}$；第 4 章回到 $F_{\text{AAM}}$。建议在 `ch03:L119` 明确注明 $F_{\text{fuse}}$ 即 MS-MoE 增强后的 AAM 聚合输出（对应第 2 章式 (2-6) 的 $F_{\text{AAM}}$），并统一 $\mathrm{LinearRed}_m$ 上下标与 `LayerNorm` 记法。

### [MINOR-04] 第 5 章文件体积近似区间单位口径微瑕
- **定位**：`ch05_visualization_system.md:L98`
- **核验结论**：正文写“小体积测试 JPEG（单张约 3–11 KB）”“高分辨率多谱复合 PNG（单张 420 KB 至 1.04 MB）”。对照 `ENGINEERING_064_RUNTIME.json`，18 张抽样 JPEG 精确范围为 `2,794 B–11,182 B`（十进制 2.79–11.18 KB），4 张 000258 PNG 精确范围为 `424,775 B–1,039,157 B`（十进制 424.8 KB–1.04 MB）。属 `rounding_ok`，建议改为“约 2.8–11.2 KB”与“约 425 KB–1.04 MB（按十进制计）”以更精准。

### [MINOR-05] 第 5 章表 5-3 两行中位数四舍五入撞值
- **定位**：`ch05_visualization_system.md:L169, L171`
- **核验结论**：`/api/get_models` 原始中位数 `15.372 ms`、`/api/rank_image/000258/RGB/1/baseline` 原始中位数 `15.365 ms`（`ENGINEERING_064_RUNTIME.json:493,549`），在表 5-3 保留两位小数后均显示为 `15.37`（`rounding_ok`）。建议表 5-3 统一保留两位或三位小数并在表注交代原始毫秒精度，避免读者误以为两行粘贴重复。

---

## 4. 全量核心主张与数值逐项核验明细表（68 项全覆盖）

### 4.1 第 3 章参数量、指标、配置与复跑统计核验

| # | 位置 | 正文宣称值 / 表述 | 原始证据来源 | 原始精确值 | 状态 |
|---:|---|---|---|---|---|
| 1 | `ch03:L57` | 1D 卷积三层参数 `1,049,088 / 2,097,664 / 4,194,816`，合计 `7,341,568`（约 `7.34M`） | `clip_multi_scale_sliding_window.py:42`（$D=512, s\in\{4,8,16\}$） | `1,049,088 + 2,097,664 + 4,194,816 = 7,341,568` | `exact_match` |
| 2 | `ch03:L70` | 单专家 `1,050,112`，三专家 `3,150,336`（约 `3.15M`） | `multi_scale_moe.py:28-88`（`512->1024->512` 无 LN） | `3 * (512*1024+1024+1024*512+512) = 3,150,336` | `exact_match` |
| 3 | `ch03:L88` | 门控 `1,184,259`（约 `1.18M`），最终融合 `263,680`（约 `0.26M`），总活跃参数 `11,939,843`（约 `11.94M`） | `multi_scale_moe.py:154-193, 557-562` | `1,184,259 + 263,680 + 7,341,568 + 3,150,336 = 11,939,843` | `exact_match` |
| 4 | `ch03:L108` | $\lambda_{\text{bal}}=0.001, \lambda_{\text{spa}}=0.0001, \lambda_{\text{div}}=0.001$，门控 LR 因子 `0.01`，$\tau=0.7$，Top-$k$ 关 | `experiment_20251013_110028/logs/train_log.txt:98-158` | `0.001 / 0.0001 / 0.001 / 0.01 / 0.7 / false` | `exact_match` |
| 5 | `ch03:L131-135` | `DIRECT=1, MAMBA=True`，`0.25 L_ID + 1.0 L_Tri` | `experiment_20251013_110028/logs/train_log.txt:57-76`；`layers/make_loss.py:68-88` | `ID_LOSS_WEIGHT: 0.25`, `TRIPLET_LOSS_WEIGHT: 1.0` | `exact_match` |
| 6 | `ch03:L254-255, L306` | 基线衰减节点 `(40, 70)`，MS-MoE 衰减节点 `(30, 50)`，“第 30 轮首次衰减后稳定进入 78.17% 附近平台” | `train_net.py:230`、`solver/scheduler_factory.py:12-27`、原始 LR 日志 | 实际为 `CosineLRScheduler`，`STEPS` 未生效 | **`config_mismatch` (MAJOR-01)** |
| 7 | `ch03:L267` | 公开 MambaPro RGBNT201：`78.9 / 83.4` | `THESIS_EVIDENCE_TABLES_AND_FIGURES.md:17`；`RESULTS_ANALYSIS.md:40` | `78.9 / 83.4` | `exact_match` |
| 8 | `ch03:L268-269` | 本地基线 A：e60 `75.2 / 80.1`（末 `75.2 / 80.1`）；B：e48 `74.9 / 80.1`（末 `74.5 / 79.3`） | `THESIS_EVIDENCE_TABLES_AND_FIGURES.md:11-12` | `75.2/80.1`、`74.9/80.1`（末 `74.5/79.3`） | `exact_match` |
| 9 | `ch03:L270, L276` | `Archive-MS3-A`：e40 `80.8 / 85.3`（R5 `91.6%`、R10 `94.5%`），e60 `80.0 / 84.6` | `experiment_20251013_110028/logs/train_log.txt:350-355, 482-485` | `80.8 / 85.3 / 91.6 / 94.5`；e60 `80.0 / 84.6` | `exact_match` |
| 10 | `ch03:L271, L276` | `Archive-MS3-B`：e55 `80.5 / 84.6`（R5 `90.1%`、R10 `92.7%`），e60 `80.4 / 84.3`，e50 权重对应 `79.5 / 82.2` | `train_20251212_041513.log:400,423,447`；`RESULTS_ANALYSIS.md:31,76` | `80.5/84.6/90.1/92.7`；e60 `80.4/84.3`；e50 `79.5/82.2` | `exact_match` |
| 11 | `ch03:L272` | `Archive-MS3-C`：e60 `79.4 / 81.9`（同轮候选权重） | `THESIS_EVIDENCE_TABLES_AND_FIGURES.md:15` | `79.4 / 81.9` | `exact_match` |
| 12 | `ch03:L276` | 相对公开参考差值：峰值 `1.6–1.9 pp`，e60 `1.1–1.5 pp`；相对本地基线算术差 `5.6–5.9 pp`（不作因果归因） | 算术核验 | `80.5-78.9=1.6`, `80.8-78.9=1.9`, `80.0-78.9=1.1`, `80.4-78.9=1.5`, `80.8-75.2=5.6`, `80.8-74.9=5.9` | `exact_match` |
| 13 | `ch03:L284-292` | 表 3-2 全部 9 组历史尺度/固定融合记录（`[4]` `76.1/80.1`、`[8]` `75.3/77.5`、`[4,8]` `76.8/80.1`、`[4,16]` `77.8/81.6`、`[8,16]` `73.6/74.8`、固定两次 `75.8/77.8` 与 `71.5/74.6` 及全部 e60 值） | `THESIS_EVIDENCE_TABLES_AND_FIGURES.md:23-31` | 全部 36 个单元格逐一比对完全一致 | `exact_match` |
| 14 | `ch03:L296` | `[8,16]` 较 `[4,16]` 低 `4.2 pp`；两次固定权重峰值相差 `4.3 pp` | 算术核验 | `77.8-73.6=4.2`；`75.8-71.5=4.3` | `exact_match` |
| 15 | `ch03:L306, L314` | 12 次 `SEED=42` 复跑：10 月 3 次 `80.40±0.26%`（`80.2–80.7`）/ e60 `79.70±0.30%`；12 月 9 次 `79.23±0.87%`（`78.3–80.8`，极差 `2.5 pp`）/ e60 `78.73±1.10%`；e5/10/25/30 均值 `56.04/49.02/74.93/78.17%`；`11/12` 末轮低于峰值，最大回落 `2.0 pp`（`78.7→76.7`） | `RESULTS_ANALYSIS.md:23-34, 65-70` + PowerShell 独立重算样本标准差 | 全部均值、标准差、极差、11/12 计数与 2.0 pp 精确吻合 | `exact_match` |
| 16 | `ch03:L316` | `Archive-MS3-A` 第 5..40 轮权重轨迹 `[0.35,0.34,0.31]`→`[0.92,0.05,0.04]`；`Archive-MS3-B` `[0.36,0.34,0.31]`→`[0.95,0.03,0.02]` | `experiment_20251013_110028/logs/train_log.txt:203-365`；`train_20251212_041513.log:205,441` | 逐轮完全一致（含两位小数舍入和为 `1.01`） | `exact_match` *(见 MINOR-02)* |

### 4.2 第 4 章分谱语义资产、三库阶段验证与 MSVR310 同批次对照核验

| # | 位置 | 正文宣称值 / 表述 | 原始证据来源 | 原始精确值 | 状态 |
|---:|---|---|---|---|---|
| 17 | `ch04:L53` | 三库 JSON 样本数：RGBNT201 `3,951 / 836`、RGBNT100 `8,675 / 8,575`、MSVR310 `1,032 / 1,055`；每库 6 JSON + 6 PT；备用目录 RGBNT100 NI 测试 JSON 截断 | `ASSET_AUDIT.md:56` | `3,951/836`、`8,675/8,575`、`1,032/1,055`；每库 6 JSON + 6 PT；`test_NI.json` L20,184 不可解析 | `exact_match` |
| 18 | `ch04:L82` | `USE_MODAL_GUIDANCE=True, GUIDANCE_RESIDUAL=True, GUIDANCE_SCALE=0.1` | `rgbnt201_text_tune_w005/.../train_log.txt:74-84` | `True / True / 0.1` | `exact_match` |
| 19 | `ch04:L108` | `Stage2-Text` 可训练参数 `31` 个，冻结参数分别为 `612`（RGBNT201）与 `570`（RGBNT100） | `rgbnt201_text_tune_w005/.../train_log.txt` & `rgbnt100_text_tune_86_w003/.../train_log.txt` | `Trainable params: 31, Frozen params: 612` / `31, 570` | `exact_match` |
| 20 | `ch04:L115` | `Archive-MSVR-Joint`：双尺度 `[8,16]`、隐藏维 `1024`、温度 `0.5`、文本 `0.005`；e1 `[E0:0.502|E1:0.498]`、e30 `[E0:0.510|E1:0.490]` | `msvr310_idea01_idea02_w0005/.../train_log.txt:2,188,342` | 全部配置及 e1/e30 权重逐字吻合 | `exact_match` |
| 21 | `ch04:L141-151` | 表 4-1 全部 9 行运行（`75.5/78.2`、`77.58/80.4`、`80.49/84.6`、`80.69/84.2` x2、`80.68/84.1`、`86.22/96.5`、`86.32/96.6`、`45.54/62.6`）及对应最佳轮、日志一位小数 | `THESIS_EVIDENCE_TABLES_AND_FIGURES.md:47-55` | 全部 9 行 36 项数值精确匹配 | `exact_match` |
| 22 | `ch04:L153` | 早期 5 轮快速验证 `66.8% / 71.8%` 仅作中期流程校验材料 | `THESIS_EVIDENCE_TABLES_AND_FIGURES.md:57`；`RESULTS_ANALYSIS.md:45` | `66.8% / 71.8%`（5 轮中期记录） | `exact_match` |
| 23 | `ch04:L156` | RGBNT201 `80.49→80.69`（`+0.20 pp` mAP, `−0.4 pp` R1）：继自 `S2MoE`（前阶段已开文本 `0.3`）；批量 `64→32`、$K$ `4→8`、种子 `1111→42`、`NECK_FEAT` `before→after`、隐藏维 `1024→1280`、载 `671` 跳 `9`、LR `1e-5` | `rgbnt201_stage2_backbone_moe` & `rgbnt201_text_tune_w005` 原始日志；`THESIS_EVIDENCE_TABLES_AND_FIGURES.md:57` | 全部超参变化与 `Loaded 671 params, skipped 9 params` 精确一致 | `exact_match` |
| 24 | `ch04:L157` | RGBNT100 `86.22→86.32`（`+0.10 pp` mAP, `+0.1 pp` R1）：关视觉 MoE，载 `615` 跳 `28`，20 轮 LR `5e-6` | `rgbnt100_text_tune_86_w003` 原始日志 | `USE_MULTI_SCALE_MOE: False`, `MAX_EPOCHS: 20`, `BASE_LR: 5e-06`, `Loaded 615 params, skipped 28 params` | `exact_match` |
| 25 | `ch04:L159` | MSVR310 批内统一 `60 轮、seed 1111、batch 64、K=4、LR 3.5e-4、每 5 轮验证`，但写“第 30/50 轮衰减” | `msvr310_*` 原始日志 | 前 6 项 `exact_match`；LR 实际为余弦退火而非 30/50 阶跃衰减 | **`config_mismatch` (MAJOR-01)** |
| 26 | `ch04:L165-168, L174` | 表 4-2 全部 4 行（最佳轮、e30、e60）及全部 pp 差值：`−2.7/−2.9`、`−4.8/−6.0`、`+4.5/+3.5`、`−2.42`、e60 `−3.7/−3.1/+3.6`、`+9.3 pp`；温度 `1.0→0.5`、平衡损失 `0.01→0.0` | `THESIS_EVIDENCE_TABLES_AND_FIGURES.md:63-66` + `msvr310_*` 原始日志 + 算术重算 | 全部数值、算术差值及配置变化完全一致 | `exact_match` |
| 27 | `ch04:L183, L186, L188` | 精选图集：RGBNT201 `000279` 命中 `8/10`（指向 `0.05`）、RGBNT100 `000598` 命中 `10/10`、MSVR310 `000002` 命中 `3/10`；每库上限 12 例；MSVR310 正式按 `same scene` 过滤而脚本按 `same camera` | `THESIS_EVIDENCE_TABLES_AND_FIGURES.md:73`；`RESULTS_ANALYSIS.md:88,97` | 全部命中数、权重指向与过滤口径完全一致 | `exact_match` |

### 4.3 第 5 章工程架构、资产覆盖与 EV1–EV6 回环实测核验

| # | 位置 | 正文宣称值 / 表述 | 原始证据来源 | 原始精确值 | 状态 |
|---:|---|---|---|---|---|
| 28 | `ch05:L48, L134` | 软硬件与依赖版本：Win11 `10.0.26300`、i7-10750H、Python `3.12.14`、Node `25.1.0`、Edge `158.0.4370.61`（`1680×1024`）、React `18.3.1`、Vite `7.1.14`、AntD `5.27.6`、Axios `1.12.2`、Zustand `5.0.8`、TanStack Query `5.90.5` | `ENGINEERING_VALIDATION_REPORT.md:8`；`ENGINEERING_064_RUNTIME.json:3-15,642,1514` | 逐字逐版本完全一致 | `exact_match` |
| 29 | `ch05:L82, L86, L100, L117, L121-122` | 布局宽度 `300/350/400/500 px`、`staleTime 5 min / gcTime 10 min / retry 3`、`HTTPServer(('127.0.0.1', 8001))`、段数 `>=7`、Base64 PNG fallback、`setTimeout 2000 / 3000 ms` | `Home.tsx`、`ConfigPanel.tsx`、`ResultPanel.tsx`、`simple_server.py` | 源码逐行验证全部一致 | `exact_match` |
| 30 | `ch05:L138` | 主树与相邻树均 `836 组 JPEG（30 PID）`；主树 PNG `60/6/0（30/3/0 对）`，相邻树 `60/60/0（30/30/0 对）` | `ENGINEERING_VALIDATION_REPORT.md:27-34` | `836 / 30`；`60/6/0` vs `60/60/0` | `exact_match` |
| 31 | `ch05:L148-155` | EV1 字节 `251 B / 12,798 B`；EV2 6 次抽样 18 张 JPEG、`000287` `128×256`、`000258_cam2_0_06.jpg`；EV3 四张 PNG 字节 `434,447 / 424,775 / 1,039,157 / 1,022,630 B`、SHA-256 100% 一致、`3158×3543` / `6408×3543`；EV4 `77 B / 79 B` JSON 404、占位宽 `194 px`；EV5 `399` 条查询、`000258` 重复 `15` 次；EV6 模拟检索 `2,056 ms`、`0` 网络请求 | `ENGINEERING_VALIDATION_REPORT.md:18-41,60-61`；`ENGINEERING_064_RUNTIME.json:21,357,395-459,710-766,1497-1502` | 全部字节数、分辨率、毫秒数与状态级别（EV1–3 VERIFIED、EV4–6 PARTIAL）100% 精确一致 | `exact_match` |
| 32 | `ch05:L169-174` | 表 5-3 轻量计时：`15.37 (0.94–15.80)`、`7.03 (4.08–29.89)`、`15.37 (3.06–27.36)`、`22.18 (5.33–39.47)`、冷加载 `1,461 ms`（导航至按钮 `1,955 ms`）、切 Top-5 `203 ms`；`get_random_target_id` `167 B` | `ENGINEERING_VALIDATION_REPORT.md:51-56`；`ENGINEERING_064_RUNTIME.json:62,493-601,648,693,752` | 标准两位小数四舍五入与整数取整均完全吻合 | `rounding_ok` *(见 MINOR-05)* |

### 4.4 跨章数字一致性与 C01–C11 / EV1–EV6 因果主张边界核验

| 核验维度 | 涉及章节 | 逐章比对结果 | 状态 |
|---|---|---|---|
| **MS-MoE 活跃参数** | `ch00:L5,19` / `ch01:L60` / `ch02:L120` / `ch03:L88,236,333` / `ch06:L9,27` | 全部统一写作 `11.94M`（卷积 `7.34M`） | `exact_match` |
| **RGBNT201 MS-MoE 峰值与 e60** | `ch00:L5,19` / `ch01:L62` / `ch03:L270-271,334` / `ch06:L9` | 全部统一为 `80.8% / 85.3%`、`80.5% / 84.6%`；e60 `80.0% / 84.6%`、`80.4% / 84.3%` | `exact_match` |
| **12 次同种子复跑与门控集中** | `ch00:L5,19` / `ch01:L62` / `ch03:L306,314,316,334` / `ch06:L9,29` | 全部统一为 `11/12` 次回落、最大 `2.0 pp`、首尺度 `0.92–0.95` | `exact_match` |
| **三库分谱语义最佳验证** | `ch00:L7,21` / `ch01:L64` / `ch04:L144,149,151,216` / `ch06:L11` | 全部统一为 RGBNT201 `80.69% / 84.2%`、RGBNT100 `86.32% / 96.6%`、MSVR310 `45.54% / 62.6%` | `exact_match` |
| **MSVR310 第 30 轮差值** | `ch00:L7,21` / `ch01:L64` / `ch04:L166-168,174,216` / `ch06:L11` | 全部统一为仅文本 `−2.7 / −4.8 pp`、联合 `+4.5 pp` | `exact_match` |
| **第 5 章资产与回环实测** | `ch00:L9,23` / `ch01:L72` / `ch05:L138,148-155,195` / `ch06:L19` | 全部统一为 `836 组 / 30 PID`、`60/6/0 PNG`、`000258` 四图 SHA-256 100% 一致、响应中位数 `7.03–22.18 ms` | `exact_match` |
| **第 2 章近邻文献引用指标** | `ch02:L96,128,138,143` / `ch01:L37` | DeMo（`70.7/72.4→79.0/82.3`, `86.41→98.79M`）、MFRNet（`69.2/76.3→80.7/83.5`）、ICPL（`75.1/77.4`）、IDEA（`80.2→79.5`, `−0.7 pp`）、NEXT（`79.2→82.4`, `36.0→44.8G`, `354→275.1 img/s`）、CTRL（`53.2/58.8/63.9/67.6`, `Δ_int=−1.9 / +0.3 pp`）、DGVR（`85.1% / 86.6% / 87.5%`）均与 `LITERATURE_EVIDENCE_MATRIX.md` 100% 一致 | `exact_match` |
| **C01–C11 与 EV1–EV6 主张红线** | `ch00`–`ch06` 全文 | C03 撤下因果净增益、C04 保留低值与容量缺口、C07/C08 区分设计职责与已定位入口且标明“训练期间最佳验证”、C09/C10 确认联合运行存在但拒宣称正交互、C11 保留负向观察、EV4–EV6 如实标为 PARTIAL 且不混同实时推理。**无一处越界过强宣称。** | `exact_match` |

---

## 5. 审计总结论

本稿在**数据保真度与学术诚信层面表现极为罕见地严谨**：68 项核心指标、算术差值、参数核算、字节校验、文献引用数值及跨章同步数值均未出现虚报、篡改或越界宣称。唯一实质性事实偏差源于学习率调度器 YAML 静态字段 `SOLVER.STEPS` 与实际代码 `CosineLRScheduler` 的不一致（`MAJOR-01`，共 6 处，均已定位至精确行号），叠加表 2-1 子集口径补充（`MAJOR-02`）与 5 项微观注记后，论文在数据与主张忠实度上可完全通过核查。
