# SemMoE-ReID

> **Semantic-guided Multi-scale Mixture-of-Experts for Tri-modal Person Re-Identification**: a research framework that extends MambaPro with 4/8/16-token expert routing and CLIP-text semantic anchors to strengthen fine-grained representation and cross-modal alignment across RGB, NIR, and TIR imagery.

[![Task](https://img.shields.io/badge/Task-Tri--modal_ReID-2563EB)](#abstract)
[![Modalities](https://img.shields.io/badge/Modalities-RGB_%C2%B7_NIR_%C2%B7_TIR-7C3AED)](#abstract)
[![Backbone](https://img.shields.io/badge/Backbone-CLIP_ViT--B%2F16-0F766E)](#mambapro-model-architecture)
[![Aggregation](https://img.shields.io/badge/Aggregation-Mamba-059669)](#relationship-to-mambapro)
[![Method](https://img.shields.io/badge/Method-Multi--scale_MoE-EA580C)](#1-multi-scale-sliding-window-moe-fusion)
[![Guidance](https://img.shields.io/badge/Guidance-VLM_%2F_CLIP_Text-DB2777)](#2-vlm-semantic-guidance)

`RGB / NIR / TIR` → `CLIP Patch Tokens` → `Multi-scale MoE` → `Mamba Aggregation` → `Semantic Guidance` → `Cross-modal Retrieval`

## Highlights

- Built on a strong CLIP-Mamba multi-modal ReID foundation.
- Introduces multi-scale sliding-window experts over CLIP patch tokens.
- Uses dynamic MoE routing to adaptively combine fine, regional, and global identity cues.
- Explores VLM/CLIP text features as semantic anchors for RGB/NIR/TIR alignment.
- Provides visual analysis including expert-routing dynamics, t-SNE feature distribution, and Top-K retrieval examples.

## Abstract

Person re-identification aims to retrieve the same identity across different cameras and scenes. In low-light, night-time, infrared, and thermal scenarios, single RGB images are often not robust enough. RGB, near-infrared (NIR), and thermal infrared (TIR) images provide complementary cues:

- RGB preserves color and texture appearance.
- NIR provides more stable structure under weak illumination.
- TIR captures heat-distribution and body-contour information.

MambaPro provides a strong foundation for this task by adapting CLIP to multi-modal ReID and using Mamba Aggregation to model long-range intra-modal and inter-modal interactions. SemMoE-ReID keeps this foundation and focuses on two additional issues:

- The original visual tokens are not fully exploited at different spatial granularities.
- Cross-modal semantic gaps still exist among RGB, NIR, and TIR features.

## Relationship to MambaPro

This project is based on MambaPro:

> MambaPro: Multi-Modal Object Re-Identification with Mamba Aggregation and Synergistic Prompt, AAAI 2025.

MambaPro introduces:

- **PFA**: Parallel Feed-Forward Adapter for adapting CLIP to multi-modal ReID.
- **SRP**: Synergistic Residual Prompt for joint multi-modal feature learning.
- **MA**: Mamba Aggregation for efficient long-sequence multi-modal interaction.

SemMoE-ReID extends the MambaPro pipeline rather than replacing it. The CLIP visual backbone and Mamba aggregation logic are preserved, while two new research ideas are added around feature granularity and semantic alignment.

## MambaPro Model Architecture

![MambaPro Overall Framework](https://raw.githubusercontent.com/924973292/MambaPro/master/results/Overall.png)

MambaPro is a CLIP-based multi-modal object ReID framework designed for RGB/NIR/TIR retrieval scenarios. It combines CLIP's pre-trained visual representation with multi-modal prompt learning and Mamba-based aggregation, forming the backbone architecture used by SemMoE-ReID.

MambaPro advances multi-modal ReID through three core modules:

1. **PFA**: Parallel Feed-Forward Adapter, which transfers CLIP's pre-trained knowledge to multi-modal ReID while preserving the original transformer information flow.
2. **SRP**: Synergistic Residual Prompt, which integrates modality-specific prompts and residual prompt refinements for joint learning across RGB, NIR, and TIR modalities.
3. **MA**: Mamba Aggregation, which models intra-modal and inter-modal feature interactions with linear complexity, making it suitable for long token sequences.

MambaPro validates its effectiveness on RGBNT201, RGBNT100, and MSVR310. In SemMoE-ReID, this architecture serves as the core feature-extraction and aggregation pipeline, while the additional modules focus on multi-scale token enhancement and VLM-driven semantic alignment.

## Contributions

### 1. Multi-scale Sliding-window MoE Fusion

The first improvement introduces a multi-scale Mixture-of-Experts module over CLIP patch tokens.

The module builds sliding-window token representations at three scales:

- **4-token window**: fine-grained local texture and small identity cues.
- **8-token window**: middle-level body-part and regional structure.
- **16-token window**: larger context and global body contour.

Each scale is assigned to an expert branch. A gating network predicts dynamic expert weights for each sample, and the fused representation is injected back into the CLS token through a residual connection. The enhanced tri-modal features are then fed into the original MambaPro aggregation module.

### 2. VLM Semantic Guidance

The second improvement introduces semantic guidance from vision-language models.

The pipeline generates or organizes text descriptions for RGB, NIR, and TIR samples, then encodes them with a CLIP text encoder. The resulting semantic features are used as high-level anchors for cross-modal feature alignment.

The semantic-guidance design contains two stages:

- **CMTF**: Cross-Modal Text Fusion during training.
- **IMSG**: Intra-Modal Semantic Guidance during inference.

This module is designed to reduce the semantic gap among RGB, NIR, and TIR modalities, especially under low-light, modality-degraded, or appearance-ambiguous conditions.

## Method Overview

![Research Overview](research_overview.png)

The overall method follows a two-branch structure:

1. **SemMoE visual enhancement**: use multi-scale expert fusion to improve patch-token representation.
2. **VLM semantic guidance**: use text features as auxiliary semantic priors for tri-modal alignment.

### IDEA01: Multi-scale MoE

![IDEA01 Architecture](idea01_architecture.png)

### IDEA02: VLM Semantic Guidance

![IDEA02 Architecture](idea02_architecture.png)

## Results

The current experiments are mainly conducted on tri-modal ReID benchmarks including RGBNT201, RGBNT100, and MSVR310.

### RGBNT201 Stage Results

| Method / Setting | mAP | Rank-1 | Note |
| --- | ---: | ---: | --- |
| MambaPro reference records | 73.3%-76.6% | - | Different training configurations |
| 8 + 16 scale MoE | 73.6% | - | Limited scale complementarity |
| 4 + 8 scale MoE | 76.8% | - | Local and regional fusion |
| 4 + 16 scale MoE | 77.8% | - | Local and global fusion |
| 4 + 8 + 16 scale MoE | **80.5%** | **84.6%** | Current best visual result |

The current best IDEA01 model improves the recorded MambaPro mAP by about 7.2 percentage points under the available experimental records. Further work is still needed to unify random seeds, training schedules, and evaluation protocols for a fully fair comparison.

### VLM Guidance Stage Results

| Experiment | mAP | Rank-1 | Note |
| --- | ---: | ---: | --- |
| 5-epoch quick validation | 66.8% | 71.8% | Verifies the full text-feature pipeline |
| 60-epoch stage run | 75.5% | 78.2% | Best recorded before epoch 48 |
| IDEA01 best visual model | **80.5%** | **84.6%** | Current strongest model |

The VLM-guided branch has completed end-to-end implementation and preliminary validation, but it has not yet surpassed the best visual-only SemMoE result. The next optimization focus is text quality, fusion position, residual strength, and training protocol consistency.

## Visualization

### Training Dynamics and Expert Routing

![MoE Training Dynamics](remote_visuals/RGBNT201_79.4mAP_MoE.png)

The expert-routing analysis shows that the fine-grained expert may dominate in later training stages. This indicates the importance of local texture cues, but also reveals a possible expert-imbalance issue.

### Feature Distribution

![t-SNE Multi-view](remote_visuals/tsne_multiview.png)

t-SNE visualization suggests that the model can form compact identity clusters, while a few identities may still split into multiple sub-clusters due to modality or pose variation.

### Retrieval Examples

![Top-10 Retrieval](remote_visuals/rank_top10_comparison.png)

The retrieval examples show successful cross-modal matching cases as well as hard negative samples with similar clothing, contour, or background appearance.

## Repository Structure

```text
.
├── README.md
├── research_overview.png
├── idea01_architecture.png
├── idea02_architecture.png
├── method_framework_detailed.png
├── scripts/
│   ├── build_method_framework_svg.py
│   └── generate_aboutreid_rank_visuals.py
├── remote_visuals/
│   ├── RGBNT201_79.4mAP_MoE.png
│   ├── tsne_multiview.png
│   └── rank_top10_comparison.png
```

## Repository Status

- Completed literature review and architectural analysis of MambaPro.
- Completed tri-modal dataset organization and evaluation-protocol study.
- Reproduced and analyzed MambaPro reference records.
- Implemented multi-scale sliding-window MoE fusion.
- Completed stage experiments and visualizations for IDEA01.
- Implemented the VLM semantic-guidance pipeline.
- Completed preliminary validation for IDEA02.
- Prepared method diagrams, routing analysis, t-SNE visualization, and retrieval examples.

## Roadmap

- Unify MambaPro, IDEA01, and IDEA02 training protocols.
- Re-run controlled experiments with fixed seeds and consistent schedules.
- Complete ablation studies for single-scale, dual-scale, tri-scale, fixed fusion, and MoE fusion.
- Add load-balancing, temperature control, or Top-K routing to reduce expert collapse.
- Improve text generation/filtering quality for VLM semantic guidance.
- Add dedicated visualizations comparing visual-only and VLM-guided models.
- Complete experiments on RGBNT100 and MSVR310.
- Organize final tables, figures, and reproducible experiment scripts.

## References

- [MambaPro: Multi-Modal Object Re-identification with Mamba Aggregation and Synergistic Prompt](https://ojs.aaai.org/index.php/AAAI/article/view/32879), AAAI 2025.
- [Original MambaPro Code](https://github.com/924973292/MambaPro).

## Acknowledgement

This repository is built upon the MambaPro framework. The main additional work focuses on SemMoE-ReID: semantic-guided multi-scale expert fusion for tri-modal person re-identification.
