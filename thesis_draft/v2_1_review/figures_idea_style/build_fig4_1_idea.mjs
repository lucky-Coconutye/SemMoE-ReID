import {
  IC, FONT_ZH, FONT_SERIF, FONT_MONO, ideaCropUri,
  box, ideaMarkers, writeIdeaSvgAndHtml
} from './design_tokens_idea.mjs';

const rgbUri = ideaCropUri('real_rgb.png');
const nirUri = ideaCropUri('real_nir.png');
const tirUri = ideaCropUri('real_tir.png');

// Fig 4-1 (Verified AutoDL Source Edition): Real CMTF (text_adapters, 4.73M) & IMSG (SafeModalGuidance, 1.05M)
const W = 1040;
const H = 716;

const mods = [
  { x: 24, name: 'RGB', sup: 'R', uri: rgbUri, fill: IC.rgbFill, stroke: IC.rgbStroke, tok: IC.rgbToken, ink: IC.rgbInk, clipId: 'c4c-rgb' },
  { x: 360, name: 'NIR', sup: 'N', uri: nirUri, fill: IC.nirFill, stroke: IC.nirStroke, tok: IC.nirToken, ink: IC.nirInk, clipId: 'c4c-nir' },
  { x: 696, name: 'TIR', sup: 'T', uri: tirUri, fill: IC.tirFill, stroke: IC.tirStroke, tok: IC.tirToken, ink: IC.tirInk, clipId: 'c4c-tir' },
];

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    ${ideaMarkers()}
    ${mods.map(m => `<clipPath id="${m.clipId}"><rect x="${m.x + 10}" y="68" width="42" height="78" rx="3"/></clipPath>`).join('\n')}
  </defs>

  <rect x="0" y="0" width="${W}" height="${H}" fill="${IC.bg}"/>

  <!-- ==================== PANEL (a): Clean 3-Modality Offline Cache ==================== -->
  <text x="20" y="28" font-family="${FONT_ZH}" font-size="14" font-weight="700" fill="${IC.ink}">(a) 离线分谱文本表征与样本键缓存（式 4-3 至 4-4）</text>

  ${mods.map(m => `
    ${box(m.x, 44, 320, 126, { fill: '#FFFFFF', stroke: m.stroke, sw: 1.15, rx: 7 })}
    <rect x="${m.x + 1}" y="45" width="318" height="17" rx="5" fill="${m.fill}"/>
    <text x="${m.x + 160}" y="57.5" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.8" font-weight="700" fill="${m.ink}">${m.name} 模态（<tspan font-family="${FONT_SERIF}" font-style="italic">I</tspan><tspan dy="2" font-size="7" font-family="${FONT_SERIF}" font-style="italic">i</tspan><tspan dy="-4.5" font-size="6.8" font-family="${FONT_SERIF}">(${m.sup})</tspan><tspan dy="2.5"> → </tspan><tspan font-family="${FONT_SERIF}" font-style="italic">T</tspan><tspan dy="2" font-size="7" font-family="${FONT_SERIF}" font-style="italic">i</tspan><tspan dy="-4.5" font-size="6.8" font-family="${FONT_SERIF}">(${m.sup})</tspan><tspan dy="2.5"> → </tspan><tspan font-family="${FONT_SERIF}" font-style="italic">t</tspan><tspan dy="2" font-size="7" font-family="${FONT_SERIF}" font-style="italic">i</tspan><tspan dy="-4.5" font-size="6.8" font-family="${FONT_SERIF}">(${m.sup})</tspan><tspan dy="2.5">）</tspan></text>

    <image x="${m.x + 10}" y="68" width="42" height="78" preserveAspectRatio="xMidYMid slice" clip-path="url(#${m.clipId})" href="${m.uri}"/>
    <rect x="${m.x + 10}" y="68" width="42" height="78" rx="3" fill="none" stroke="${m.stroke}" stroke-width="1.35"/>
    <text x="${m.x + 31}" y="159" text-anchor="middle" font-family="${FONT_SERIF}" font-size="9.4" font-weight="700" fill="${m.ink}"><tspan font-style="italic">I</tspan><tspan dy="1.8" font-size="6.8" font-style="italic">i</tspan><tspan dy="-4.5" font-size="6.5">(${m.sup})</tspan></text>

    <line x1="${m.x + 56}" y1="107" x2="${m.x + 76}" y2="107" stroke="${m.stroke}" stroke-width="1.25" marker-end="url(#arr-${m.name.toLowerCase()})"/>

    ${box(m.x + 80, 76, 84, 62, { fill: m.fill, stroke: m.stroke, sw: 1.15, rx: 6 })}
    <text x="${m.x + 122}" y="96" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.4" font-weight="700" fill="${m.ink}">公开 IDEA 标注</text>
    <text x="${m.x + 122}" y="113" text-anchor="middle" font-family="${FONT_SERIF}" font-size="9.8" font-style="italic" font-weight="700" fill="${IC.ink}">T<tspan dy="1.8" font-size="7">i</tspan><tspan dy="-4.5" font-size="6.6" font-style="normal">(${m.sup})</tspan></text>
    <text x="${m.x + 122}" y="130" text-anchor="middle" font-family="${FONT_ZH}" font-size="8.4" fill="${IC.subInk}">Qwen-VL JSON</text>

    <line x1="${m.x + 164}" y1="107" x2="${m.x + 184}" y2="107" stroke="${m.stroke}" stroke-width="1.25" marker-end="url(#arr-${m.name.toLowerCase()})"/>

    ${box(m.x + 188, 76, 86, 62, { fill: IC.frozenFill, stroke: m.stroke, sw: 1.15, rx: 6 })}
    <text x="${m.x + 231}" y="96" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10" font-weight="700" fill="${IC.ink}">CLIP 文本编码</text>
    <text x="${m.x + 231}" y="113" text-anchor="middle" font-family="${FONT_SERIF}" font-size="9.6" font-style="italic" fill="${IC.subInk}">E<tspan dy="1.8" font-size="7" font-style="normal">text</tspan></text>
    <text x="${m.x + 231}" y="130" text-anchor="middle" font-family="${FONT_ZH}" font-size="8.6" fill="${IC.mutedInk}">（参数冻结）</text>

    <line x1="${m.x + 274}" y1="107" x2="${m.x + 290}" y2="107" stroke="${m.stroke}" stroke-width="1.25" marker-end="url(#arr-${m.name.toLowerCase()})"/>
    <rect x="${m.x + 294}" y="84" width="13" height="46" rx="2" fill="${m.tok}" stroke="${m.stroke}" stroke-width="1.15"/>
    <text x="${m.x + 300.5}" y="146" text-anchor="middle" font-family="${FONT_SERIF}" font-size="9.8" font-style="italic" font-weight="700" fill="${m.ink}">t<tspan dy="1.8" font-size="7">i</tspan><tspan dy="-4.5" font-size="6.5" font-style="normal">(${m.sup})</tspan></text>

    <line x1="${m.x + 300.5}" y1="170" x2="${m.x + 300.5}" y2="188" stroke="${m.stroke}" stroke-width="1.3" marker-end="url(#arr-${m.name.toLowerCase()})"/>
  `).join('\n')}

  <!-- Offline Cache Bar -->
  ${box(24, 192, 992, 50, { fill: IC.amberFill, stroke: IC.amberStroke, sw: 1.35, rx: 7 })}
  <text x="520" y="213" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.5" font-weight="700" fill="${IC.amberInk}">离线文本特征缓存（按键查表）　<tspan font-family="${FONT_SERIF}" font-size="11.2" fill="${IC.ink}">ℳ<tspan dy="2" font-size="7.8">cache</tspan><tspan dy="-2"> : (</tspan><tspan font-style="italic">d, k</tspan><tspan dy="2" font-size="7.8" font-style="italic">i</tspan><tspan dy="-2">, </tspan><tspan font-style="italic">m</tspan>) ↦ <tspan font-style="italic">t</tspan><tspan dy="2" font-size="7.8" font-style="italic">i</tspan><tspan dy="-4.5" font-size="7.2">(m)</tspan><tspan dy="2.5"> ∈ ℝ</tspan><tspan dy="-3" font-size="7.4" font-style="italic">D</tspan><tspan dy="1.6" font-size="6.2" font-style="italic">t</tspan></tspan></text>
  <text x="520" y="233" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.5" fill="${IC.subInk}">模型输入 <tspan font-family="${FONT_MONO}" font-weight="700" fill="${IC.ink}">text_features</tspan>（<tspan font-family="${FONT_SERIF}" font-style="italic">D</tspan><tspan dy="1.6" font-size="7.2" font-family="${FONT_SERIF}">t</tspan><tspan dy="-1.6"> = 512</tspan>）　·　按样本键匹配三模态（避免行序错配）</text>

  <!-- Subtle Horizontal Section Divider -->
  <line x1="20" y1="262" x2="1020" y2="262" stroke="#E5E7EB" stroke-width="1.15"/>

  <!-- Clean Vertical Bus from Cache to Left CMTF (and IMSG) and Right IMSG -->
  <line x1="520" y1="242" x2="520" y2="546" stroke="${IC.trainStroke}" stroke-width="1.45"/>
  <circle cx="520" cy="400" r="3" fill="${IC.trainStroke}"/>
  <!-- Right tap into IMSG -->
  <path d="M 520 400 L 568 400" fill="none" stroke="${IC.trainStroke}" stroke-width="1.45" marker-end="url(#arr-trn)"/>
  <!-- Left tap into Training-side IMSG (v3 alignment) -->
  <path d="M 520 400 L 472 400" fill="none" stroke="${IC.trainStroke}" stroke-width="1.45" marker-end="url(#arr-trn)"/>
  <!-- Left tap into CMTF -->
  <path d="M 520 546 L 472 546" fill="none" stroke="${IC.trainStroke}" stroke-width="1.45" marker-end="url(#arr-trn)"/>

  <text x="495" y="391" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10.4" font-style="italic" font-weight="700" fill="${IC.trainInk}">t<tspan dy="1.8" font-size="7.2">i</tspan><tspan dy="-4.5" font-size="6.8" font-style="normal">(R)</tspan></text>
  <text x="546" y="391" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10.4" font-style="italic" font-weight="700" fill="${IC.trainInk}">t<tspan dy="1.8" font-size="7.2">i</tspan><tspan dy="-4.5" font-size="6.8" font-style="normal">(R)</tspan></text>
  <text x="495" y="537" text-anchor="middle" font-family="${FONT_SERIF}" font-size="11" font-weight="700" fill="${IC.trainInk}">𝒯<tspan dy="2" font-size="7.8" font-style="italic">i</tspan></text>

  <!-- ==================== PANEL (b): Training Path (IMSG + AAM + CMTF) ==================== -->
  <text x="24" y="290" font-family="${FONT_ZH}" font-size="13.2" font-weight="700" fill="${IC.ink}">(b) 训练期路径：聚合前 IMSG + 聚合后 CMTF（式 4-5 至 4-8）</text>

  ${box(36, 310, 432, 42, { fill: IC.neutralFill, stroke: IC.ink, sw: 1.2, rx: 7 })}
  <rect x="52" y="321" width="18" height="18" rx="2.5" fill="${IC.rgbToken}" stroke="${IC.rgbStroke}" stroke-width="1"/>
  <rect x="74" y="321" width="18" height="18" rx="2.5" fill="${IC.nirToken}" stroke="${IC.nirStroke}" stroke-width="1"/>
  <rect x="96" y="321" width="18" height="18" rx="2.5" fill="${IC.tirToken}" stroke="${IC.tirStroke}" stroke-width="1"/>
  <text x="282" y="335" text-anchor="middle" font-family="${FONT_ZH}" font-size="11" font-weight="700" fill="${IC.ink}">三谱视觉编码（共享 CLIP + 可选 MS-MoE）</text>
  <line x1="252" y1="352" x2="252" y2="372" stroke="${IC.ink}" stroke-width="1.35" marker-end="url(#arr-blk)"/>

  ${box(36, 376, 432, 46, { fill: IC.trainFill, stroke: IC.trainStroke, sw: 1.45, rx: 7 })}
  <text x="252" y="396" text-anchor="middle" font-family="${FONT_ZH}" font-size="11" font-weight="700" fill="${IC.trainInk}">IMSG 聚合前模态语义引导（v3 训练/推理对齐）</text>
  <text x="252" y="413" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.4" fill="${IC.subInk}">共享 <tspan font-family="${FONT_MONO}" font-size="9" fill="${IC.ink}">SafeModalGuidance</tspan> 通道门控调制三路序列（式 4-7 至 4-8）</text>
  <line x1="252" y1="422" x2="252" y2="442" stroke="${IC.ink}" stroke-width="1.35" marker-end="url(#arr-blk)"/>

  ${box(36, 446, 432, 44, { fill: IC.nirFill, stroke: IC.nirStroke, sw: 1.35, rx: 7 })}
  <text x="252" y="466" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.4" font-weight="700" fill="${IC.nirInk}">AAM 跨模态视觉聚合</text>
  <text x="252" y="482" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.5" fill="${IC.subInk}">输出联合视觉特征 <tspan font-family="${FONT_SERIF}" font-style="italic" font-weight="700" fill="${IC.ink}">F</tspan><tspan dy="2" font-size="7.4" font-family="${FONT_SERIF}">AAM,i</tspan><tspan dy="-2"> ∈ ℝ</tspan><tspan dy="-2.5" font-size="7.4" font-family="${FONT_SERIF}">3D</tspan><tspan dy="2.5">（1536 维）</tspan></text>
  <line x1="252" y1="490" x2="252" y2="510" stroke="${IC.ink}" stroke-width="1.35" marker-end="url(#arr-blk)"/>

  ${box(36, 514, 432, 66, { fill: IC.trainFill, stroke: IC.trainStroke, sw: 1.65, rx: 8 })}
  <text x="252" y="534" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.4" font-weight="700" fill="${IC.trainInk}">CMTF 聚合后文本融合（三路 <tspan font-family="${FONT_MONO}" font-size="10.2">text_adapters</tspan>，4.73M）</text>
  <text x="252" y="554" text-anchor="middle" font-family="${FONT_SERIF}" font-size="11.4" font-weight="700" fill="${IC.ink}"><tspan font-style="italic">F</tspan><tspan dy="2" font-size="7.8">train,i</tspan><tspan dy="-2"> = </tspan><tspan font-style="italic">F</tspan><tspan dy="2" font-size="7.8">AAM,i</tspan><tspan dy="-2"> + </tspan><tspan font-style="italic">λ</tspan><tspan dy="2" font-size="7.8">text</tspan><tspan dy="-2"> · (</tspan><tspan font-style="italic">F</tspan><tspan dy="2" font-size="7.8">AAM,i</tspan><tspan dy="-2"> ⊙ </tspan><tspan font-style="italic">σ</tspan>(<tspan font-style="italic">u&#x0304;</tspan><tspan dy="2" font-size="7.8" font-style="italic">i</tspan><tspan dy="-2">))</tspan></text>
  <text x="252" y="571" text-anchor="middle" font-family="${FONT_ZH}" font-size="9" fill="${IC.subInk}">Linear(512→768)→GELU→Dropout→Linear(768→1536)→LN，三路均值调制</text>

  <line x1="252" y1="580" x2="252" y2="602" stroke="${IC.trainStroke}" stroke-width="1.35" marker-end="url(#arr-trn)"/>

  ${box(36, 606, 432, 38, { fill: IC.lossFill, stroke: IC.lossStroke, sw: 1.25, rx: 7 })}
  <text x="252" y="629" text-anchor="middle" font-family="${FONT_ZH}" font-size="11" font-weight="700" fill="${IC.lossInk}">身份分类与度量学习监督（<tspan font-family="${FONT_SERIF}" font-style="italic">L</tspan><tspan dy="2" font-size="7.6" font-family="${FONT_SERIF}">ID</tspan><tspan dy="-2"> + </tspan><tspan font-family="${FONT_SERIF}" font-style="italic">L</tspan><tspan dy="2" font-size="7.6" font-family="${FONT_SERIF}">Tri</tspan><tspan dy="-2">，仅训练期）</tspan></text>

  <!-- ==================== PANEL (c): Retrieval Path (IMSG + AAM) ==================== -->
  <text x="572" y="290" font-family="${FONT_ZH}" font-size="13.2" font-weight="700" fill="${IC.ink}">(c) 检索期路径：聚合前模态语义引导（IMSG，式 4-7 至 4-8）</text>

  ${box(572, 310, 432, 42, { fill: IC.neutralFill, stroke: IC.ink, sw: 1.2, rx: 7 })}
  <rect x="588" y="321" width="18" height="18" rx="2.5" fill="${IC.rgbToken}" stroke="${IC.rgbStroke}" stroke-width="1"/>
  <rect x="610" y="321" width="18" height="18" rx="2.5" fill="${IC.nirToken}" stroke="${IC.nirStroke}" stroke-width="1"/>
  <rect x="632" y="321" width="18" height="18" rx="2.5" fill="${IC.tirToken}" stroke="${IC.tirStroke}" stroke-width="1"/>
  <text x="818" y="335" text-anchor="middle" font-family="${FONT_ZH}" font-size="11" font-weight="700" fill="${IC.ink}">三谱视觉编码（输出单模态 <tspan font-family="${FONT_SERIF}" font-style="italic">X</tspan><tspan dy="2" font-size="7.4" font-family="${FONT_SERIF}" font-style="italic">i</tspan><tspan dy="-5" font-size="7" font-family="${FONT_SERIF}">(m)</tspan><tspan dy="3">）</tspan></text>
  <line x1="788" y1="352" x2="788" y2="372" stroke="${IC.ink}" stroke-width="1.35" marker-end="url(#arr-blk)"/>

  ${box(572, 376, 432, 96, { fill: IC.trainFill, stroke: IC.trainStroke, sw: 1.65, rx: 8 })}
  <text x="788" y="397" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.4" font-weight="700" fill="${IC.trainInk}">IMSG 聚合前模态引导（<tspan font-family="${FONT_MONO}" font-size="10.2">SafeModalGuidance</tspan>，1.05M）</text>
  <text x="788" y="418" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10.6" fill="${IC.ink}"><tspan font-style="italic">g</tspan><tspan dy="1.8" font-size="7.2" font-style="italic">i</tspan><tspan dy="-4.8" font-size="6.8">(m)</tspan><tspan dy="3"> = </tspan><tspan font-style="italic">σ</tspan>(MLP<tspan dy="1.8" font-size="7.2">gate</tspan><tspan dy="-1.8">[LN(</tspan><tspan font-style="italic">c</tspan><tspan dy="1.8" font-size="7.2" font-style="italic">i</tspan><tspan dy="-4.8" font-size="6.8">(m)</tspan><tspan dy="3">) ‖ </tspan><tspan font-style="italic">W</tspan><tspan dy="1.8" font-size="7.2" font-style="italic">a</tspan><tspan dy="-1.8">LN(</tspan><tspan font-style="italic">t</tspan><tspan dy="1.8" font-size="7.2" font-style="italic">i</tspan><tspan dy="-4.8" font-size="6.8">(R)</tspan><tspan dy="3">)]) ∈ (0, 1)</tspan><tspan dy="-3" font-size="7.2" font-style="italic">D</tspan></text>
  <text x="788" y="440" text-anchor="middle" font-family="${FONT_SERIF}" font-size="11.2" font-weight="700" fill="${IC.ink}"><tspan font-style="italic">X&#x0303;</tspan><tspan dy="2" font-size="7.6">sem,i</tspan><tspan dy="-5.2" font-size="7">(m)</tspan><tspan dy="3.2"> = Clamp</tspan><tspan dy="2" font-size="7.2">[−10,10]</tspan><tspan dy="-2">(</tspan><tspan font-style="italic">X</tspan><tspan dy="2" font-size="7.6" font-style="italic">i</tspan><tspan dy="-5.2" font-size="7">(m)</tspan><tspan dy="3.2"> + </tspan><tspan font-style="italic">α</tspan><tspan dy="2" font-size="7.6">sem</tspan><tspan dy="-2"> · (</tspan><tspan font-style="italic">X</tspan><tspan dy="2" font-size="7.6" font-style="italic">i</tspan><tspan dy="-5.2" font-size="7">(m)</tspan><tspan dy="3.2"> ⊙ </tspan><tspan font-style="italic">g</tspan><tspan dy="2" font-size="7.6" font-style="italic">i</tspan><tspan dy="-5.2" font-size="7">(m)</tspan><tspan dy="3.2">))</tspan></text>
  <text x="788" y="461" text-anchor="middle" font-family="${FONT_ZH}" font-size="9" fill="${IC.subInk}">通道门控广播至全部 <tspan font-family="${FONT_SERIF}" font-style="italic">N</tspan>+1 个标记 · 可学习缩放 <tspan font-family="${FONT_SERIF}" font-style="italic">α</tspan><tspan dy="1.5" font-size="6.8" font-family="${FONT_SERIF}">sem</tspan><tspan dy="-1.5">（初值 0.1）</tspan></text>

  <line x1="788" y1="472" x2="788" y2="510" stroke="${IC.trainStroke}" stroke-width="1.35" marker-end="url(#arr-trn)"/>

  ${box(572, 514, 432, 66, { fill: IC.nirFill, stroke: IC.nirStroke, sw: 1.35, rx: 7 })}
  <text x="788" y="542" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.8" font-weight="700" fill="${IC.nirInk}">AAM 跨模态视觉聚合</text>
  <text x="788" y="563" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.6" fill="${IC.subInk}">对语义校正后的三谱序列执行局部 Mamba 扫描与全局读出（不启用 CMTF）</text>

  <line x1="788" y1="580" x2="788" y2="602" stroke="${IC.ink}" stroke-width="1.35" marker-end="url(#arr-blk)"/>

  ${box(572, 606, 432, 38, { fill: IC.rgbFill, stroke: IC.rgbStroke, sw: 1.25, rx: 7 })}
  <text x="788" y="629" text-anchor="middle" font-family="${FONT_ZH}" font-size="11" font-weight="700" fill="${IC.rgbInk}"><tspan font-family="${FONT_SERIF}" font-style="italic">L</tspan><tspan dy="2" font-size="7.6" font-family="${FONT_SERIF}">2</tspan><tspan dy="-2"> 归一化检索向量 → 平方欧氏距离排序（式 2-1）</tspan></text>

  <!-- Minimalist 1-Line Verification Legend Footer -->
  <line x1="20" y1="666" x2="1020" y2="666" stroke="#E5E7EB" stroke-width="1"/>
  <rect x="24" y="679" width="18" height="12" rx="2.5" fill="${IC.trainFill}" stroke="${IC.trainStroke}" stroke-width="1.35"/>
  <text x="50" y="689" font-family="${FONT_ZH}" font-size="9.8" fill="${IC.ink}"><tspan font-weight="700" fill="${IC.trainInk}">可训练语义模块</tspan>：CMTF（4.73M，18 张量）+ IMSG（1.05M，13 张量）= 5.79M（31 个可训练张量，经远端源码核实）</text>
  <text x="1016" y="689" text-anchor="end" font-family="${FONT_ZH}" font-size="9.5" fill="${IC.mutedInk}">MS-MoE 按运行配置启闭</text>
</svg>
`;

writeIdeaSvgAndHtml('fig4_1_semantic_idea', svg, W, H);
console.log('Built verified AutoDL-source Fig 4-1.');
