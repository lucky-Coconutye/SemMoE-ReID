import {
  IC, FONT_ZH, FONT_SERIF, ideaCropUri,
  box, ideaMarkers, tokenColumn,
  opCircle, trapezoidH, writeIdeaSvgAndHtml
} from './design_tokens_idea.mjs';

const rgbUri = ideaCropUri('real_rgb.png');
const nirUri = ideaCropUri('real_nir.png');
const tirUri = ideaCropUri('real_tir.png');

// Fig 2-1 (De-AI Clean Academic Edition): Zero emojis, pure straight lines, crisp MambaPro visual DNA
const W = 1040;
const H = 396;

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    ${ideaMarkers()}
    <clipPath id="c2c-rgb"><rect x="24" y="54" width="42" height="78" rx="3"/></clipPath>
    <clipPath id="c2c-nir"><rect x="24" y="148" width="42" height="78" rx="3"/></clipPath>
    <clipPath id="c2c-tir"><rect x="24" y="242" width="42" height="78" rx="3"/></clipPath>
  </defs>

  <rect x="0" y="0" width="${W}" height="${H}" fill="${IC.bg}"/>
  <text x="20" y="28" font-family="${FONT_ZH}" font-size="14" font-weight="700" fill="${IC.ink}">MambaPro 共享视觉编码、模态适配与双路径聚合基线（式 2-4 至 2-6）</text>

  <!-- Real RGB / NIR / TIR Paired Inputs -->
  <image x="24" y="54" width="42" height="78" preserveAspectRatio="xMidYMid slice" clip-path="url(#c2c-rgb)" href="${rgbUri}"/>
  <rect x="24" y="54" width="42" height="78" rx="3" fill="none" stroke="${IC.rgbStroke}" stroke-width="1.5"/>
  <text x="45" y="144" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10.2" font-weight="700" fill="${IC.rgbInk}">RGB (<tspan font-style="italic">I</tspan><tspan dy="-2.5" font-size="7">(R)</tspan><tspan dy="2.5">)</tspan></text>

  <image x="24" y="148" width="42" height="78" preserveAspectRatio="xMidYMid slice" clip-path="url(#c2c-nir)" href="${nirUri}"/>
  <rect x="24" y="148" width="42" height="78" rx="3" fill="none" stroke="${IC.nirStroke}" stroke-width="1.5"/>
  <text x="45" y="238" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10.2" font-weight="700" fill="${IC.nirInk}">NIR (<tspan font-style="italic">I</tspan><tspan dy="-2.5" font-size="7">(N)</tspan><tspan dy="2.5">)</tspan></text>

  <image x="24" y="242" width="42" height="78" preserveAspectRatio="xMidYMid slice" clip-path="url(#c2c-tir)" href="${tirUri}"/>
  <rect x="24" y="242" width="42" height="78" rx="3" fill="none" stroke="${IC.tirStroke}" stroke-width="1.5"/>
  <text x="45" y="332" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10.2" font-weight="700" fill="${IC.tirInk}">TIR (<tspan font-style="italic">I</tspan><tspan dy="-2.5" font-size="7">(T)</tspan><tspan dy="2.5">)</tspan></text>

  <!-- 100% Straight Horizontal Arrows -> Shared CLIP -->
  <line x1="70" y1="93" x2="104" y2="93" stroke="${IC.rgbStroke}" stroke-width="1.3" marker-end="url(#arr-rgb)"/>
  <line x1="70" y1="187" x2="104" y2="187" stroke="${IC.nirStroke}" stroke-width="1.3" marker-end="url(#arr-nir)"/>
  <line x1="70" y1="281" x2="104" y2="281" stroke="${IC.tirStroke}" stroke-width="1.3" marker-end="url(#arr-tir)"/>

  <!-- 3 Modality-Colored Shared CLIP Blocks -->
  ${box(108, 58, 108, 70, { fill: IC.rgbFill, stroke: IC.rgbStroke, sw: 1.3, rx: 6 })}
  <text x="162" y="84" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.2" font-weight="700" fill="${IC.rgbInk}">共享 CLIP</text>
  <text x="162" y="101" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10" fill="${IC.ink}">ViT-B/16 (冻结)</text>
  <text x="162" y="117" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.2" fill="${IC.subInk}">+ PFA / SRP</text>

  ${box(108, 152, 108, 70, { fill: IC.nirFill, stroke: IC.nirStroke, sw: 1.3, rx: 6 })}
  <text x="162" y="178" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.2" font-weight="700" fill="${IC.nirInk}">共享 CLIP</text>
  <text x="162" y="195" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10" fill="${IC.ink}">ViT-B/16 (冻结)</text>
  <text x="162" y="211" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.2" fill="${IC.subInk}">+ PFA / SRP</text>

  ${box(108, 246, 108, 70, { fill: IC.tirFill, stroke: IC.tirStroke, sw: 1.3, rx: 6 })}
  <text x="162" y="272" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.2" font-weight="700" fill="${IC.tirInk}">共享 CLIP</text>
  <text x="162" y="289" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10" fill="${IC.ink}">ViT-B/16 (冻结)</text>
  <text x="162" y="305" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.2" fill="${IC.subInk}">+ PFA / SRP</text>

  <line x1="162" y1="128" x2="162" y2="152" stroke="#9CA3AF" stroke-width="1" stroke-dasharray="2.5,2"/>
  <line x1="162" y1="222" x2="162" y2="246" stroke="#9CA3AF" stroke-width="1" stroke-dasharray="2.5,2"/>

  <!-- 100% Straight Horizontal Arrows -> Token Columns (ZERO zig-zag!) -->
  <line x1="216" y1="93" x2="246" y2="93" stroke="${IC.rgbStroke}" stroke-width="1.3" marker-end="url(#arr-rgb)"/>
  <line x1="216" y1="187" x2="246" y2="187" stroke="${IC.nirStroke}" stroke-width="1.3" marker-end="url(#arr-nir)"/>
  <line x1="216" y1="281" x2="246" y2="281" stroke="${IC.tirStroke}" stroke-width="1.3" marker-end="url(#arr-tir)"/>

  ${tokenColumn(254, 60, IC.rgbToken, IC.rgbStroke, { count: 5, cell: 11.5, gap: 2 })}
  ${tokenColumn(254, 154, IC.nirToken, IC.nirStroke, { count: 5, cell: 11.5, gap: 2 })}
  ${tokenColumn(254, 248, IC.tirToken, IC.tirStroke, { count: 5, cell: 11.5, gap: 2 })}
  <text x="260" y="51" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10.5" font-style="italic" font-weight="700" fill="${IC.ink}">X<tspan dy="-3" font-size="7.2" font-style="normal">(m)</tspan></text>

  <!-- Clean Collector Bracket -> AAM Module -->
  <path d="M 274 93 L 294 93 L 294 281 L 274 281" fill="none" stroke="${IC.ink}" stroke-width="1.15"/>
  <line x1="274" y1="187" x2="294" y2="187" stroke="${IC.ink}" stroke-width="1.15"/>

  <!-- Outer AAM Boundary (clean subtle dashed frame) -->
  ${box(322, 54, 558, 266, { fill: '#FAFBFD', stroke: IC.nirStroke, sw: 1.2, rx: 9, dash: '5,3' })}
  <text x="336" y="73" font-family="${FONT_ZH}" font-size="11" font-weight="700" fill="${IC.nirInk}">AAM 跨模态聚合模块</text>

  <!-- Clean 2-lane split inside AAM (zero crossings!) -->
  <line x1="294" y1="187" x2="342" y2="187" stroke="${IC.ink}" stroke-width="1.25"/>
  <path d="M 342 187 L 342 126 L 368 126" fill="none" stroke="${IC.ink}" stroke-width="1.3" marker-end="url(#arr-blk)"/>
  <path d="M 342 187 L 342 252 L 368 252" fill="none" stroke="${IC.ink}" stroke-width="1.3" marker-end="url(#arr-blk)"/>

  <!-- Upper Lane: Local Patches -> MA -> Mean Pool -->
  ${box(372, 102, 112, 48, { fill: '#FFFFFF', stroke: IC.ink, sw: 1.15, rx: 6 })}
  <text x="428" y="122" text-anchor="middle" font-family="${FONT_ZH}" font-size="11" font-weight="700" fill="${IC.ink}">局部图块 <tspan font-family="${FONT_SERIF}" font-style="italic">x</tspan><tspan dy="-3" font-size="7.4" font-family="${FONT_SERIF}">(m)</tspan></text>
  <text x="428" y="140" text-anchor="middle" font-family="${FONT_SERIF}" font-size="9.6" fill="${IC.subInk}">每模态 <tspan font-style="italic">N</tspan> × <tspan font-style="italic">D</tspan></text>

  <line x1="484" y1="126" x2="516" y2="126" stroke="${IC.ink}" stroke-width="1.3" marker-end="url(#arr-blk)"/>

  ${box(520, 96, 134, 60, { fill: IC.trainFill, stroke: IC.trainStroke, sw: 1.35, rx: 7, dash: '5,3' })}
  <text x="587" y="120" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.8" font-weight="700" fill="${IC.trainInk}">MA 状态空间扫描</text>
  <text x="587" y="140" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.5" fill="${IC.subInk}">2层模态内/间 · 式 (2-5)</text>

  <line x1="654" y1="126" x2="688" y2="126" stroke="${IC.ink}" stroke-width="1.3" marker-end="url(#arr-blk)"/>
  ${opCircle(702, 126, 'A', { fill: IC.opAvgFill, stroke: IC.opAvgStroke, r: 11.5 })}
  <text x="702" y="106" text-anchor="middle" font-family="${FONT_SERIF}" font-size="11" font-style="italic" font-weight="700" fill="${IC.ink}">x&#x0302;<tspan dy="-3" font-size="7.4" font-style="normal">(m)</tspan></text>
  <line x1="692" y1="95.5" x2="699" y2="95.5" stroke="${IC.ink}" stroke-width="0.9"/>

  <line x1="714" y1="126" x2="748" y2="126" stroke="${IC.ink}" stroke-width="1.3" marker-end="url(#arr-blk)"/>

  <!-- Lower Lane: Global CLS Straight Pass-Through -->
  ${box(372, 228, 112, 48, { fill: IC.amberFill, stroke: IC.amberStroke, sw: 1.25, rx: 6 })}
  <text x="428" y="248" text-anchor="middle" font-family="${FONT_ZH}" font-size="11" font-weight="700" fill="${IC.amberInk}">全局 CLS <tspan font-family="${FONT_SERIF}" font-style="italic">c</tspan><tspan dy="-3" font-size="7.4" font-family="${FONT_SERIF}">(m)</tspan></text>
  <text x="428" y="266" text-anchor="middle" font-family="${FONT_SERIF}" font-size="9.6" fill="${IC.subInk}">每模态 <tspan font-style="italic">D</tspan></text>

  <line x1="484" y1="252" x2="748" y2="252" stroke="${IC.amberStroke}" stroke-width="1.4" marker-end="url(#arr-amb)"/>
  <text x="616" y="242" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.8" fill="${IC.amberInk}">直通保留至读出端（第 3 章于此介入 MS-MoE）</text>

  <!-- AAM Dual-Path Readout -->
  ${box(752, 96, 114, 186, { fill: '#FFFFFF', stroke: IC.ink, sw: 1.3, rx: 7 })}
  <text x="809" y="158" text-anchor="middle" font-family="${FONT_ZH}" font-size="12" font-weight="700" fill="${IC.ink}">双路径读出</text>
  <text x="809" y="182" text-anchor="middle" font-family="${FONT_ZH}" font-size="10" fill="${IC.subInk}">拼接 → LN</text>
  <text x="809" y="200" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10.2" fill="${IC.ink}">→ LinearRed<tspan dy="2" font-size="7.4" font-style="italic">m</tspan></text>
  <text x="809" y="222" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.5" fill="${IC.subInk}">三模态串联</text>
  <text x="809" y="242" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.2" fill="${IC.mutedInk}">式 (2-6)</text>

  <!-- Final Output 3-color bar F_AAM + Loss -->
  <line x1="866" y1="189" x2="904" y2="189" stroke="${IC.ink}" stroke-width="1.4" marker-end="url(#arr-blk)"/>
  <g transform="translate(908, 144)">
    <rect x="0" y="0" width="15" height="30" rx="2" fill="${IC.rgbToken}" stroke="${IC.rgbStroke}" stroke-width="1.15"/>
    <rect x="0" y="30" width="15" height="30" rx="2" fill="${IC.nirToken}" stroke="${IC.nirStroke}" stroke-width="1.15"/>
    <rect x="0" y="60" width="15" height="30" rx="2" fill="${IC.tirToken}" stroke="${IC.tirStroke}" stroke-width="1.15"/>
  </g>
  <text x="915" y="252" text-anchor="middle" font-family="${FONT_SERIF}" font-size="11.8" font-style="italic" font-weight="700" fill="${IC.ink}">F<tspan dy="2.5" font-size="8" font-style="normal">AAM</tspan></text>
  <text x="915" y="268" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.2" fill="${IC.subInk}">(3<tspan font-family="${FONT_SERIF}" font-style="italic">D</tspan>=1536)</text>

  <line x1="923" y1="189" x2="950" y2="189" stroke="${IC.ink}" stroke-width="1.3" marker-end="url(#arr-blk)"/>
  ${box(954, 171, 68, 36, { fill: IC.lossFill, stroke: IC.lossStroke, sw: 1.25, rx: 6 })}
  <text x="988" y="193" text-anchor="middle" font-family="${FONT_SERIF}" font-size="11" font-style="italic" font-weight="700" fill="${IC.lossInk}">L<tspan dy="2" font-size="7.6" font-style="normal">ID</tspan><tspan dy="-2">+L</tspan><tspan dy="2" font-size="7.6" font-style="normal">Tri</tspan></text>

  <!-- Minimalist 1-line Bottom Footer (ZERO emojis!) -->
  <line x1="20" y1="354" x2="1020" y2="354" stroke="#E5E7EB" stroke-width="1"/>
  <rect x="24" y="364" width="11" height="11" rx="2" fill="#FFFFFF" stroke="${IC.ink}" stroke-width="1"/>
  <text x="29.5" y="373.5" text-anchor="middle" font-family="${FONT_SERIF}" font-size="11" font-weight="700" fill="${IC.ink}">*</text>
  <text x="41" y="373.5" font-family="${FONT_ZH}" font-size="9.6" fill="${IC.subInk}">CLS 标记</text>
  ${opCircle(114, 369.5, 'A', { fill: IC.opAvgFill, stroke: IC.opAvgStroke, r: 7, fontSize: 8.5 })}
  <text x="126" y="373.5" font-family="${FONT_ZH}" font-size="9.6" fill="${IC.subInk}">均值池化</text>
  <text x="1016" y="373.5" text-anchor="end" font-family="${FONT_ZH}" font-size="9.6" fill="${IC.subInk}"><tspan font-weight="700" fill="${IC.amberInk}">第 3 章扩展</tspan>：沿 CLS 支路接入 MS-MoE　｜　<tspan font-weight="700" fill="${IC.trainInk}">第 4 章分界</tspan>：AAM 聚合前（IMSG）/ 聚合后（CMTF）语义接口</text>
</svg>
`;

writeIdeaSvgAndHtml('fig2_1_mambapro_idea', svg, W, H);
console.log('Built clean de-AI Fig 2-1.');
