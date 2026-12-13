# 摘要

多模态目标重识别联合可见光（RGB）、近红外（NIR）与热红外（TIR）三谱图像，旨在缓解复杂光照、夜间低照度及恶劣天气下的单模态检索退化。现有以 MambaPro 为代表的共享视觉变换器与状态空间双路径基线虽兼顾全局与局部表征，但在同谱全局读出多尺度机理、视觉压缩漏损条件下分谱文本的生效边界，以及离线检索产物的交互可视化工程实现方面仍有待深化。围绕该统一任务，本文完成三项核心工作：

第一，提出并剖析多尺度专家视觉读出模块（MS-MoE）。在共享 CLIP ViT-B/16 与 AAM 之间，通过一维无填充分组卷积（尺度 4/8/16）、三路残差尺度专家及样本条件密集门控（前向活跃参数 11.94M），仅以残差方式增强同谱 CLS 标记而保持原局部序列无损进入状态空间扫描。代数推导证明固定输入下其等价于偏移均值仿射组合，满足同偏移置换不变性与 16 相位嵌套条件，据此拆解四类竞争解释。RGBNT201 归档日志显示三尺度动态运行峰值达 80.8% / 85.3% 与 80.5% / 84.6%（固定第 60 轮 80.0% / 84.6% 与 80.4% / 84.3%），12 次同种子复跑呈 11/12 次末轮回落（最大 2.0 pp）与首尺度权重集中（0.92–0.95）；因跨配方差异，本文严守边界不宣称独立净增益。

第二，设计并探索分谱语义引导框架（CMTF/IMSG）。依据数据处理不等式界定零泄漏文本满足 $I(Y;T\mid X)=0$ 且依赖压缩漏损 $I(Y;T\mid Z)>0$ 的前提，确立离线分谱 JSON 与 CLIP 文本缓存契约，划分训练期聚合后融合（CMTF）与检索期聚合前校正（IMSG）设计职责。三库训练期最佳验证在 RGBNT201、RGBNT100（关视觉 MoE）与 MSVR310（联合）上分别达 80.69% / 84.2%、86.32% / 96.6% 与 45.54% / 62.6%；MSVR310 同批次呈仅文本负向（−2.7/−4.8 pp）与联合正向（+4.5 pp），缺视觉单臂前不宣称正交互，并提出零训练三条件受控推理检验协议。

第三，构建并验收四层离线检索可视化系统。解耦离线计算、本地归档、Python 轻量 HTTP 服务与 React/TypeScript 前端，确立双实体多对一投影契约，在 836 组三谱样本（30 PID）与主快照（60/6/0 PNG）上完成 EV1–EV6 回环实测，验证身份 000258 四张图件 HTTP 200 及 SHA-256 100% 一致、Top-10 缺件 404 恢复与演示模拟零请求隔离。

**关键词**：多模态目标重识别；混合专家；多尺度视觉读出；分谱语义引导；检索可视化系统

---

# Abstract

Multimodal object re-identification (Re-ID) integrates visible (RGB), near-infrared (NIR), and thermal infrared (TIR) images to mitigate single-modality retrieval degradation under complex illumination, nighttime low light, and adverse weather. Although dual-path baselines such as MambaPro combine a shared Vision Transformer with state-space aggregation to capture global and local cues, three boundaries remain under-explored: the multi-scale readout mechanism at the intra-spectral global branch, the effectiveness conditions of spectral-specific text when visual compression loses fine-grained attributes, and the engineering translation of offline retrieval outputs into an interactive inspection system. Centered on this unified task, this thesis delivers three core contributions:

First, this thesis proposes and analyzes a Multi-Scale Mixture-of-Experts Visual Readout module (MS-MoE). Between the shared CLIP ViT-B/16 encoder and the Mamba Aggregation Module (AAM), unpadded 1D grouped convolutions (scales 4, 8, and 16), three residual scale-specific experts, and sample-conditional dense gating (11.94M active forward parameters) residually enhance only the intra-spectral CLS token while leaving the original patch sequence unmodified for state-space scanning. Algebraic analysis under fixed inputs establishes exact equivalence to affine combinations of phase-offset means, proving offset-preserving permutation invariance and 16-phase nesting and framing four competing explanations. Archived RGBNT201 logs showed that three-scale dynamic runs reached peaks of 80.8% / 85.3% and 80.5% / 84.6% (80.0% / 84.6% and 80.4% / 84.3% at fixed epoch 60), while 12 same-seed runs exhibited final-epoch drops in 11/12 cases (up to 2.0 pp) and first-scale gating concentration (0.92–0.95). Owing to cross-recipe differences, isolated net gains are not claimed.

Second, it designs and explores a Spectral-Specific Semantic Guidance Framework (CMTF/IMSG). Under the data processing inequality, zero-leakage text satisfies $I(Y;T\mid X)=0$ and yields potential utility only under visual compression loss where $I(Y;T\mid Z)>0$. An offline contract of per-spectrum JSON descriptions and CLIP text caches is defined alongside stage-separated design roles for post-aggregation training fusion (CMTF) and pre-aggregation inference guidance (IMSG). Best-during-training validation records reached 80.69% / 84.2% on RGBNT201, 86.32% / 96.6% on RGBNT100 (visual MoE disabled), and 45.54% / 62.6% on MSVR310 (joint). Same-batch MSVR310 contrasts showed negative text-only shifts (−2.7 and −4.8 pp) alongside a positive joint shift (+4.5 pp); without the visual-only arm, positive interaction is not claimed, and a zero-training three-condition inference protocol is formulated.

Third, it engineers and validates a four-layer offline retrieval visualization system. Decoupling offline generation, local archives, a lightweight Python HTTP server, and a React/TypeScript frontend via a many-to-one dual-entity key projection, loopback testing (EV1–EV6) over 836 tri-spectral sample groups (30 PIDs) and the primary snapshot (60/6/0 PNGs) confirmed HTTP 200 delivery with 100% SHA-256 byte consistency across four images of identity 000258, refresh-free Top-10 404 recovery, and zero-request isolation of frontend simulation controls.

**Keywords**: Multimodal Object Re-Identification; Mixture of Experts; Multi-Scale Visual Readout; Spectral-Specific Semantic Guidance; Retrieval Visualization System

<!-- SLOT-CH0-ABSTRACT: 后续完成 SLOT-CH3/CH4 补跑后同步更新摘要中的受控配对净增益与语义三条件结论 -->
