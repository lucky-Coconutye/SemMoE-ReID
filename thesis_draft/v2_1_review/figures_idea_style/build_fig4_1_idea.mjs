import {
  IC, FONT_ZH, FONT_SERIF, FONT_MONO, ideaCropUri,
  box, ideaMarkers, writeIdeaSvgAndHtml
} from './design_tokens_idea.mjs';

const rgbUri = ideaCropUri('real_rgb.png');
const nirUri = ideaCropUri('real_nir.png');
const tirUri = ideaCropUri('real_tir.png');

// Fig 4-1 (De-AI Clean Academic Edition): Zero emojis, pure white breathing space, crisp IDEA 3-column top + clean dual interfaces
const W = 1040;
const H = 690;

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

  <!-- Offline Cache Bar (aligned flush with 3-column grid x=24..1016) -->
  ${box(24, 192, 992, 50, { fill: IC.amberFill, stroke: IC.amberStroke, sw: 1.35, rx: 7 })}
  <text x="520" y="213" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.5" font-weight="700" fill="${IC.amberInk}">离线文本特征缓存（按键查表）　<tspan font-family="${FONT_SERIF}" font-size="11.2" fill="${IC.ink}">ℳ<tspan dy="2" font-size="7.8">cache</tspan><tspan dy="-2"> : (</tspan><tspan font-style="italic">d, k</tspan><tspan dy="2" font-size="7.8" font-style="italic">i</tspan><tspan dy="-2">, </tspan><tspan font-style="italic">m</tspan>) ↦ <tspan font-style="italic">t</tspan><tspan dy="2" font-size="7.8" font-style="italic">i</tspan><tspan dy="-4.5" font-size="7.2">(m)</tspan><tspan dy="2.5"> ∈ ℝ</tspan><tspan dy="-3" font-size="7.4" font-style="italic">D</tspan><tspan dy="1.6" font-size="6.2" font-style="italic">t</tspan></tspan></text>
  <text x="520" y="233" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.5" fill="${IC.subInk}">模型输入 <tspan font-family="${FONT_MONO}" font-weight="700" fill="${IC.ink}">text_features</tspan>　·　按样本键匹配三模态（避免行序错配）</text>

  <!-- Subtle Horizontal Section Divider -->
  <line x1="20" y1="264" x2="1020" y2="264" stroke="#E5E7EB" stroke-width="1.15"/>

  <!-- Single Clean Vertical Bus from Cache to Left CMTF and Right IMSG -->
  <line x1="520" y1="242" x2="520" y2="516" stroke="${IC.trainStroke}" stroke-width="1.5" stroke-dasharray="5,3"/>
  <circle cx="520" cy="436" r="2.8" fill="${IC.trainStroke}"/>
  <path d="M 520 516 L 472 516" fill="none" stroke="${IC.trainStroke}" stroke-width="1.5" stroke-dasharray="5,3" marker-end="url(#arr-trn)"/>
  <path d="M 520 436 L 568 436" fill="none" stroke="${IC.trainStroke}" stroke-width="1.5" stroke-dasharray="5,3" marker-end="url(#arr-trn)"/>
  <text x="495" y="507" text-anchor="middle" font-family="${FONT_SERIF}" font-size="11" font-weight="700" fill="${IC.trainInk}">𝒯<tspan dy="2" font-size="7.8" font-style="italic">i</tspan></text>
  <text x="546" y="427" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10.8" font-style="italic" font-weight="700" fill="${IC.trainInk}">q<tspan dy="2" font-size="7.6">i</tspan><tspan dy="-5" font-size="7.2" font-style="normal">(m)</tspan></text>

  <!-- ==================== PANEL (b): Training-Side CMTF ==================== -->
  <text x="24" y="294" font-family="${FONT_ZH}" font-size="13.5" font-weight="700" fill="${IC.ink}">(b) 训练侧设计：聚合后文本融合（CMTF，式 4-5）</text>

  ${box(36, 316, 432, 44, { fill: IC.neutralFill, stroke: IC.ink, sw: 1.2, rx: 7 })}
  <rect x="52" y="328" width="18" height="18" rx="2.5" fill="${IC.rgbToken}" stroke="${IC.rgbStroke}" stroke-width="1"/>
  <rect x="74" y="328" width="18" height="18" rx="2.5" fill="${IC.nirToken}" stroke="${IC.nirStroke}" stroke-width="1"/>
  <rect x="96" y="328" width="18" height="18" rx="2.5" fill="${IC.tirToken}" stroke="${IC.tirStroke}" stroke-width="1"/>
  <text x="282" y="342" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.2" font-weight="700" fill="${IC.ink}">三谱视觉编码（共享 CLIP + 可选 MS-MoE）</text>
  <line x1="252" y1="360" x2="252" y2="394" stroke="${IC.ink}" stroke-width="1.35" marker-end="url(#arr-blk)"/>

  ${box(36, 398, 432, 50, { fill: IC.nirFill, stroke: IC.nirStroke, sw: 1.35, rx: 7 })}
  <text x="252" y="420" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.8" font-weight="700" fill="${IC.nirInk}">AAM 跨模态视觉聚合</text>
  <text x="252" y="438" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.8" fill="${IC.subInk}">输出联合视觉特征 <tspan font-family="${FONT_SERIF}" font-style="italic" font-weight="700" fill="${IC.ink}">F</tspan><tspan dy="2" font-size="7.6" font-family="${FONT_SERIF}">AAM,i</tspan><tspan dy="-2"> ∈ ℝ</tspan><tspan dy="-2.8" font-size="7.6" font-family="${FONT_SERIF}">3D</tspan></text>
  <line x1="252" y1="448" x2="252" y2="480" stroke="${IC.ink}" stroke-width="1.35" marker-end="url(#arr-blk)"/>

  ${box(36, 484, 432, 64, { fill: IC.trainFill, stroke: IC.trainStroke, sw: 1.65, rx: 8, dash: '6,3' })}
  <text x="252" y="508" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.8" font-weight="700" fill="${IC.trainInk}">CMTF 聚合后文本融合（候选设计接口）</text>
  <text x="252" y="532" text-anchor="middle" font-family="${FONT_SERIF}" font-size="11.8" font-weight="700" fill="${IC.ink}"><tspan font-style="italic">F</tspan><tspan dy="2.2" font-size="8">train,i</tspan><tspan dy="-2.2"> = Φ</tspan><tspan dy="2.2" font-size="8">CMTF</tspan><tspan dy="-2.2">(</tspan><tspan font-style="italic">F</tspan><tspan dy="2.2" font-size="8">AAM,i</tspan><tspan dy="-2.2">, 𝒯</tspan><tspan dy="2.2" font-size="8" font-style="italic">i</tspan><tspan dy="-2.2"> ; </tspan><tspan font-style="italic">λ</tspan><tspan dy="2.2" font-size="8">text</tspan><tspan dy="-2.2">)</tspan></text>

  <line x1="252" y1="548" x2="252" y2="578" stroke="${IC.trainStroke}" stroke-width="1.35" stroke-dasharray="4,2.5" marker-end="url(#arr-trn)"/>

  ${box(36, 582, 432, 40, { fill: IC.lossFill, stroke: IC.lossStroke, sw: 1.25, rx: 7 })}
  <text x="252" y="606" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.2" font-weight="700" fill="${IC.lossInk}">身份分类与度量学习监督（<tspan font-family="${FONT_SERIF}" font-style="italic">L</tspan><tspan dy="2" font-size="7.8" font-family="${FONT_SERIF}">ID</tspan><tspan dy="-2"> + </tspan><tspan font-family="${FONT_SERIF}" font-style="italic">L</tspan><tspan dy="2" font-size="7.8" font-family="${FONT_SERIF}">Tri</tspan><tspan dy="-2">）</tspan></text>

  <!-- ==================== PANEL (c): Retrieval-Side IMSG ==================== -->
  <text x="572" y="294" font-family="${FONT_ZH}" font-size="13.5" font-weight="700" fill="${IC.ink}">(c) 检索侧设计：聚合前模态引导（IMSG，式 4-6）</text>

  ${box(572, 316, 432, 44, { fill: IC.neutralFill, stroke: IC.ink, sw: 1.2, rx: 7 })}
  <rect x="588" y="328" width="18" height="18" rx="2.5" fill="${IC.rgbToken}" stroke="${IC.rgbStroke}" stroke-width="1"/>
  <rect x="610" y="328" width="18" height="18" rx="2.5" fill="${IC.nirToken}" stroke="${IC.nirStroke}" stroke-width="1"/>
  <rect x="632" y="328" width="18" height="18" rx="2.5" fill="${IC.tirToken}" stroke="${IC.tirStroke}" stroke-width="1"/>
  <text x="818" y="342" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.2" font-weight="700" fill="${IC.ink}">三谱视觉编码（输出单模态 <tspan font-family="${FONT_SERIF}" font-style="italic">X</tspan><tspan dy="2" font-size="7.6" font-family="${FONT_SERIF}" font-style="italic">i</tspan><tspan dy="-5.5" font-size="7.2" font-family="${FONT_SERIF}">(m)</tspan><tspan dy="3.5">）</tspan></text>
  <line x1="788" y1="360" x2="788" y2="398" stroke="${IC.ink}" stroke-width="1.35" marker-end="url(#arr-blk)"/>

  ${box(572, 402, 432, 64, { fill: IC.trainFill, stroke: IC.trainStroke, sw: 1.65, rx: 8, dash: '6,3' })}
  <text x="788" y="426" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.8" font-weight="700" fill="${IC.trainInk}">IMSG 聚合前模态引导（候选设计接口）</text>
  <text x="788" y="450" text-anchor="middle" font-family="${FONT_SERIF}" font-size="11.8" font-weight="700" fill="${IC.ink}"><tspan font-style="italic">X&#x0303;</tspan><tspan dy="2.2" font-size="8">sem,i</tspan><tspan dy="-5.8" font-size="7.4">(m)</tspan><tspan dy="3.6"> = Ψ</tspan><tspan dy="2.2" font-size="8">IMSG</tspan><tspan dy="-2.2">(</tspan><tspan font-style="italic">X</tspan><tspan dy="2.2" font-size="8" font-style="italic">i</tspan><tspan dy="-5.8" font-size="7.4">(m)</tspan><tspan dy="3.6">, </tspan><tspan font-style="italic">q</tspan><tspan dy="2.2" font-size="8" font-style="italic">i</tspan><tspan dy="-5.8" font-size="7.4">(m)</tspan><tspan dy="3.6"> ; </tspan><tspan font-style="italic">α</tspan><tspan dy="2.2" font-size="8">sem</tspan><tspan dy="-2.2">)</tspan></text>

  <line x1="788" y1="466" x2="788" y2="494" stroke="${IC.trainStroke}" stroke-width="1.35" stroke-dasharray="4,2.5" marker-end="url(#arr-trn)"/>

  ${box(572, 498, 432, 50, { fill: IC.nirFill, stroke: IC.nirStroke, sw: 1.35, rx: 7 })}
  <text x="788" y="520" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.8" font-weight="700" fill="${IC.nirInk}">AAM 跨模态视觉聚合</text>
  <text x="788" y="538" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.8" fill="${IC.subInk}">对语义校正后的三谱特征执行局部扫描与读出</text>

  <line x1="788" y1="548" x2="788" y2="578" stroke="${IC.ink}" stroke-width="1.35" marker-end="url(#arr-blk)"/>

  ${box(572, 582, 432, 40, { fill: IC.rgbFill, stroke: IC.rgbStroke, sw: 1.25, rx: 7 })}
  <text x="788" y="606" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.2" font-weight="700" fill="${IC.rgbInk}"><tspan font-family="${FONT_SERIF}" font-style="italic">L</tspan><tspan dy="2" font-size="8" font-family="${FONT_SERIF}">2</tspan><tspan dy="-2"> 归一化检索向量 → 平方欧氏距离排序（式 2-1）</tspan></text>

  <!-- Minimalist 1-Line Verification Legend Footer (ZERO emojis!) -->
  <line x1="20" y1="646" x2="1020" y2="646" stroke="#E5E7EB" stroke-width="1"/>
  <rect x="24" y="658" width="18" height="12" rx="2.5" fill="${IC.nirFill}" stroke="${IC.nirStroke}" stroke-width="1.25"/>
  <text x="50" y="668" font-family="${FONT_ZH}" font-size="10" fill="${IC.ink}"><tspan font-weight="700">实线模块/箭线</tspan>：已核实的公开标注缓存与视觉主干</text>

  <rect x="344" y="658" width="18" height="12" rx="2.5" fill="${IC.trainFill}" stroke="${IC.trainStroke}" stroke-width="1.35" stroke-dasharray="4,2"/>
  <text x="370" y="668" font-family="${FONT_ZH}" font-size="10" fill="${IC.ink}"><tspan font-weight="700" fill="${IC.trainInk}">虚线模块/箭线</tspan>：阶段设计接口（历史前向与检查点绑定待核证）</text>

  <text x="1016" y="668" text-anchor="end" font-family="${FONT_ZH}" font-size="9.6" fill="${IC.mutedInk}">MS-MoE 按运行配置启闭</text>
</svg>
`;

writeIdeaSvgAndHtml('fig4_1_semantic_idea', svg, W, H);
console.log('Built clean de-AI Fig 4-1.');
