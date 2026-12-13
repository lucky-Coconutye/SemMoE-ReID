# 摘要

多模态目标重识别联合可见光（RGB）、近红外（NIR）与热红外（TIR）三类互补成像模态，旨在缓解夜间低照度、强眩光与复杂气象下的单模态检索退化问题。围绕 MambaPro 双路径基线，现有研究在多尺度视觉特征增强机理、语义引导跨模态融合及离线检索结果的交互式可视化复查方面仍有深化空间。本文完成了三项系统性工作：

第一，提出多尺度混合专家视觉特征增强方法（MS-MoE）。在共享 CLIP ViT-B/16 编码器与状态空间聚合模块（AAM）之间，构建跨模态共享的无填充一维分组卷积（尺度 4、8、16）、三路残差尺度专家与样本条件密集门控分支（前向活跃参数 11.94M），仅以残差增强各模态全局分类标记，保持原始局部图块序列无损进入状态空间扫描。代数推导证明其固定输入下等价于组间偏移均值的仿射组合，满足同偏移置换不变性与 16 相位线性嵌套关系。RGBNT201 基准上三尺度动态配置峰值轮达 80.8% mAP / 85.3% Rank-1 与 80.5% / 84.6%（固定第 60 轮 80.0% / 84.6% 与 80.4% / 84.3%），12 次同种子复跑刻画了 11/12 次末轮回落（最大 2.0 pp）及首尺度门控集中（0.92–0.95）。

第二，提出基于语义引导的跨模态融合方法（CMTF/IMSG）。依据信息论数据处理不等式确立零泄漏文本满足 $I(Y;T\mid X)=0$，其判别增益源于视觉压缩漏损下的 $I(Y;T\mid Z)>0$；构建模态独立文本与冻结 CLIP 离线缓存管线，协同设计训练期聚合后融合（CMTF）、检索期聚合前引导（IMSG）及仅微调 31 个语义参数张量的两阶段冻结微调策略。极小融合权重（0.005–0.05）下，RGBNT201、RGBNT100（关闭视觉 MoE）与 MSVR310（联合配置）最佳验证达 80.69% / 84.2%、86.32% / 96.6% 与 45.54% / 62.6%；MSVR310 同批次对照呈仅文本回落（−2.7 / −4.8 pp）与联合提升（+4.5 pp），并制定了受控配对与零训练三条件推理检验方案。

第三，设计与实现四层解耦离线检索可视化系统。分离离线计算、本地归档、Python 轻量 HTTP 服务与 React/TypeScript 前端，建立双实体资源键映射与代理/直连双通道加载机制。在 836 组多模态样本（30 个 PID）与主验证快照（60/6/0 PNG）上完成 EV1–EV6 回环验收，证实身份 000258 四幅排序图 HTTP 200 及 SHA-256 100% 一致、Top-10 缺件 404 无刷新恢复、演示零请求隔离及 7.03–22.18 ms 响应中位数。

**关键词**：多模态目标重识别；多尺度特征增强；混合专家；语义引导跨模态融合；检索可视化系统

---

# Abstract

Multimodal object re-identification (Re-ID) integrates visible (RGB), near-infrared (NIR), and thermal infrared (TIR) modalities to mitigate single-modality degradation under low light, glare, and adverse weather. Extending dual-path baselines such as MambaPro, this thesis advances multi-scale visual enhancement, semantic-guided cross-modal fusion, and interactive retrieval visualization through three main contributions:

First, this thesis proposes a Multi-Scale Mixture-of-Experts visual feature enhancement method (MS-MoE). Between the shared CLIP ViT-B/16 encoder and the Mamba Aggregation Module (AAM), a modality-shared bypass combines unpadded 1D grouped convolutions (scales 4, 8, and 16), three residual scale-specific experts, and sample-conditional dense gating (11.94M active forward parameters). It residually refines each modality's global CLS token while forwarding the original patch sequence unmodified into state-space scanning. Algebraic analysis under fixed inputs establishes exact equivalence to affine combinations of offset means, proving offset-preserving permutation invariance and 16-phase linear nesting. On RGBNT201, archived three-scale dynamic runs reached peak validation scores of 80.8% / 85.3% and 80.5% / 84.6% (80.0% / 84.6% and 80.4% / 84.3% at fixed epoch 60), while 12 same-seed replays quantified final-epoch drops in 11/12 runs (up to 2.0 pp) and first-scale gating concentration (0.92–0.95).

Second, this thesis introduces a semantic-guided cross-modal fusion framework (CMTF/IMSG). Under the data processing inequality, zero-leakage text satisfies $I(Y;T\mid X)=0$ and provides discriminative value when visual compression incurs loss where $I(Y;T\mid Z)>0$. We build an offline pipeline of modality-independent descriptions and frozen CLIP caches, coupling post-aggregation Cross-Modal Text Fusion (CMTF) during training with pre-aggregation Inference-time Modal Semantic Guidance (IMSG) and a two-stage fine-tuning schedule updating 31 semantic tensors. Under small weights (0.005–0.05), best-during-training validation reached 80.69% / 84.2% on RGBNT201, 86.32% / 96.6% on RGBNT100 (visual MoE disabled), and 45.54% / 62.6% on MSVR310 (joint). Same-batch MSVR310 contrasts recorded text-only drops (−2.7 and −4.8 pp) alongside a +4.5 pp joint gain, complemented by controlled paired ablation and zero-training three-condition inference protocols.

Third, this thesis engineers a four-layer offline retrieval visualization system separating offline generation, local archives, a lightweight Python HTTP server, and a React/TypeScript frontend via dual-entity key projection and proxy/direct delivery. Loopback tests (EV1–EV6) over 836 multimodal sample groups (30 PIDs) and the primary snapshot (60/6/0 PNGs) verified HTTP 200 delivery with 100% SHA-256 byte identity across four maps of identity 000258, refresh-free Top-10 404 recovery, zero-request simulation isolation, and 7.03–22.18 ms median local HTTP latency.

**Keywords**: Multimodal Object Re-Identification; Multi-Scale Feature Enhancement; Mixture of Experts; Semantic-Guided Cross-Modal Fusion; Retrieval Visualization System

<!-- SLOT-CH0-ABSTRACT: 后续完成 SLOT-CH3/CH4 补跑后同步更新摘要中的受控配对净增益与语义三条件结论 -->
