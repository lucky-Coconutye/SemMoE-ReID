import {
  IC, FONT_ZH, FONT_SERIF, ideaCropUri,
  box, ideaMarkers, tokenColumn,
  opCircle, blockArrowRight, trapezoidH, writeIdeaSvgAndHtml
} from './design_tokens_idea.mjs';

const rgbUri = ideaCropUri('real_rgb.png');
const nirUri = ideaCropUri('real_nir.png');
const tirUri = ideaCropUri('real_tir.png');

// Fig 3-1 (De-AI Clean Academic Edition): Zero emojis, pure straight orthogonal lines, authentic IDEA/MambaPro colors
const W = 1040;
const H = 736;

function buildRealPedestrianGrid(gx, gy, cell = 9.2) {
  const cols = 8, rows = 16;
  const gw = cols * cell;
  const gh = rows * cell;
  const parts = [];
  parts.push(`<clipPath id="clip-ped-grid"><rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" rx="2"/></clipPath>`);
  parts.push(`<image x="${gx}" y="${gy}" width="${gw}" height="${gh}" preserveAspectRatio="xMidYMid slice" clip-path="url(#clip-ped-grid)" href="${rgbUri}" opacity="0.88"/>`);
  parts.push(`<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="#FFFFFF" opacity="0.20"/>`);
  parts.push(`<rect x="${gx}" y="${gy}" width="${gw}" height="${cell * 2}" fill="#FFF4DC" opacity="0.40"/>`);
  for (let c = 1; c < cols; c++) {
    parts.push(`<line x1="${gx + c * cell}" y1="${gy}" x2="${gx + c * cell}" y2="${gy + gh}" stroke="#FFFFFF" stroke-width="0.65" opacity="0.85"/>`);
  }
  for (let r = 1; r < rows; r++) {
    parts.push(`<line x1="${gx}" y1="${gy + r * cell}" x2="${gx + gw}" y2="${gy + r * cell}" stroke="#FFFFFF" stroke-width="0.65" opacity="0.85"/>`);
  }
  parts.push(`<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="none" stroke="${IC.ink}" stroke-width="1.2"/>`);
  parts.push(`<rect x="${gx}" y="${gy}" width="${gw}" height="${cell * 2}" fill="none" stroke="${IC.amberStroke}" stroke-width="1.5"/>`);
  return parts.join('\n');
}

function buildScaleStrip(x, y, groupSize, fillA, fillB, stroke, divider, cellW = 9.2, cellH = 13.5) {
  const n = 16;
  const parts = [];
  for (let i = 0; i < n; i++) {
    const g = Math.floor(i / groupSize);
    const fill = groupSize === 16 ? fillA : (g % 2 === 0 ? fillA : fillB);
    parts.push(`<rect x="${x + i * cellW}" y="${y}" width="${cellW}" height="${cellH}" fill="${fill}" stroke="${stroke}" stroke-width="0.7"/>`);
  }
  for (let i = groupSize; i < n; i += groupSize) {
    const lx = x + i * cellW;
    parts.push(`<line x1="${lx}" y1="${y - 1.5}" x2="${lx}" y2="${y + cellH + 1.5}" stroke="${divider}" stroke-width="1.65"/>`);
  }
  parts.push(`<rect x="${x}" y="${y}" width="${n * cellW}" height="${cellH}" fill="none" stroke="${stroke}" stroke-width="1.1"/>`);
  return parts.join('\n');
}

function buildExpertBox(x, y, idx, fill, stroke, ink) {
  const cy = y + 25;
  return `
    ${box(x, y, 114, 50, { fill, stroke, sw: 1.25, rx: 6 })}
    <text x="${x + 10}" y="${y + 12.5}" font-family="${FONT_ZH}" font-size="9.6" font-weight="700" fill="${ink}">专家 <tspan font-family="${FONT_SERIF}" font-style="italic">E</tspan><tspan dy="2" font-size="7.2" font-family="${FONT_SERIF}">${idx}</tspan></text>
    <line x1="${x}" y1="${cy}" x2="${x + 14}" y2="${cy}" stroke="${IC.ink}" stroke-width="0.95"/>
    <circle cx="${x + 7}" cy="${cy}" r="1.6" fill="${stroke}"/>
    ${trapezoidH(x + 14, cy - 10, 21, 15, 24, { fill: '#FFFFFF', stroke, sw: 1.0 })}
    <text x="${x + 24.5}" y="${cy + 3.2}" text-anchor="middle" font-family="${FONT_SERIF}" font-size="8" fill="${IC.ink}">W<tspan dy="1.8" font-size="6">1</tspan></text>
    <rect x="${x + 40}" y="${cy - 8.5}" width="26" height="17" rx="2.5" fill="#FFFFFF" stroke="${stroke}" stroke-width="1.0"/>
    <text x="${x + 53}" y="${cy + 3}" text-anchor="middle" font-family="${FONT_SERIF}" font-size="7.8" font-weight="700" fill="${IC.ink}">GELU</text>
    ${trapezoidH(x + 71, cy - 10, 21, 24, 15, { fill: '#FFFFFF', stroke, sw: 1.0 })}
    <text x="${x + 81.5}" y="${cy + 3.2}" text-anchor="middle" font-family="${FONT_SERIF}" font-size="8" fill="${IC.ink}">W<tspan dy="1.8" font-size="6">2</tspan></text>
    <line x1="${x + 35}" y1="${cy}" x2="${x + 40}" y2="${cy}" stroke="${IC.ink}" stroke-width="0.85"/>
    <line x1="${x + 66}" y1="${cy}" x2="${x + 71}" y2="${cy}" stroke="${IC.ink}" stroke-width="0.85"/>
    <line x1="${x + 92}" y1="${cy}" x2="${x + 97}" y2="${cy}" stroke="${IC.ink}" stroke-width="0.85"/>
    <circle cx="${x + 102.5}" cy="${cy}" r="5.5" fill="#FFFFFF" stroke="${IC.ink}" stroke-width="1.0"/>
    <text x="${x + 102.5}" y="${cy + 3.2}" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10" font-weight="700" fill="${IC.ink}">+</text>
    <path d="M ${x + 7} ${cy} L ${x + 7} ${y + 44} L ${x + 102.5} ${y + 44} L ${x + 102.5} ${cy + 5.5}" fill="none" stroke="${stroke}" stroke-width="0.9"/>
  `;
}

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    ${ideaMarkers()}
    <clipPath id="cp3-rgb"><rect x="26" y="54" width="42" height="78" rx="3"/></clipPath>
    <clipPath id="cp3-nir"><rect x="26" y="148" width="42" height="78" rx="3"/></clipPath>
    <clipPath id="cp3-tir"><rect x="26" y="242" width="42" height="78" rx="3"/></clipPath>
  </defs>

  <rect x="0" y="0" width="${W}" height="${H}" fill="${IC.bg}"/>

  <!-- ==================== PANEL (a): Ultra-Clean Straight-Flow Architecture ==================== -->
  <text x="20" y="28" font-family="${FONT_ZH}" font-size="14" font-weight="700" fill="${IC.ink}">(a) MS-MoE 在 MambaPro 中的接入位置（<tspan font-family="${FONT_SERIF}" font-style="italic">m</tspan> ∈ {<tspan font-family="${FONT_SERIF}" font-style="italic">R, N, T</tspan>}）</text>

  <!-- Subtle light divider line under Panel (a) instead of heavy box -->
  <line x1="20" y1="354" x2="1020" y2="354" stroke="#E5E7EB" stroke-width="1.15"/>

  <!-- Left: Real RGB / NIR / TIR Paired Pedestrian Inputs -->
  <image x="26" y="54" width="42" height="78" preserveAspectRatio="xMidYMid slice" clip-path="url(#cp3-rgb)" href="${rgbUri}"/>
  <rect x="26" y="54" width="42" height="78" rx="3" fill="none" stroke="${IC.rgbStroke}" stroke-width="1.5"/>
  <text x="47" y="144" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10.5" font-weight="700" fill="${IC.rgbInk}">RGB (<tspan font-style="italic">I</tspan><tspan dy="-2.5" font-size="7.2">(R)</tspan><tspan dy="2.5">)</tspan></text>

  <image x="26" y="148" width="42" height="78" preserveAspectRatio="xMidYMid slice" clip-path="url(#cp3-nir)" href="${nirUri}"/>
  <rect x="26" y="148" width="42" height="78" rx="3" fill="none" stroke="${IC.nirStroke}" stroke-width="1.5"/>
  <text x="47" y="238" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10.5" font-weight="700" fill="${IC.nirInk}">NIR (<tspan font-style="italic">I</tspan><tspan dy="-2.5" font-size="7.2">(N)</tspan><tspan dy="2.5">)</tspan></text>

  <image x="26" y="242" width="42" height="78" preserveAspectRatio="xMidYMid slice" clip-path="url(#cp3-tir)" href="${tirUri}"/>
  <rect x="26" y="242" width="42" height="78" rx="3" fill="none" stroke="${IC.tirStroke}" stroke-width="1.5"/>
  <text x="47" y="332" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10.5" font-weight="700" fill="${IC.tirInk}">TIR (<tspan font-style="italic">I</tspan><tspan dy="-2.5" font-size="7.2">(T)</tspan><tspan dy="2.5">)</tspan></text>

  <!-- Clean straight short arrows into Shared CLIP -->
  <line x1="72" y1="93" x2="108" y2="93" stroke="${IC.rgbStroke}" stroke-width="1.35" marker-end="url(#arr-rgb)"/>
  <line x1="72" y1="187" x2="108" y2="187" stroke="${IC.nirStroke}" stroke-width="1.35" marker-end="url(#arr-nir)"/>
  <line x1="72" y1="281" x2="108" y2="281" stroke="${IC.tirStroke}" stroke-width="1.35" marker-end="url(#arr-tir)"/>

  <!-- 3 Modality-Colored Shared CLIP Blocks (clean typography, ZERO icons) -->
  ${box(112, 58, 108, 70, { fill: IC.rgbFill, stroke: IC.rgbStroke, sw: 1.3, rx: 6 })}
  <text x="166" y="84" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.2" font-weight="700" fill="${IC.rgbInk}">共享 CLIP</text>
  <text x="166" y="101" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10.2" fill="${IC.ink}">ViT-B/16 (冻结)</text>
  <text x="166" y="117" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.2" fill="${IC.subInk}">+ PFA / SRP</text>

  ${box(112, 152, 108, 70, { fill: IC.nirFill, stroke: IC.nirStroke, sw: 1.3, rx: 6 })}
  <text x="166" y="178" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.2" font-weight="700" fill="${IC.nirInk}">共享 CLIP</text>
  <text x="166" y="195" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10.2" fill="${IC.ink}">ViT-B/16 (冻结)</text>
  <text x="166" y="211" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.2" fill="${IC.subInk}">+ PFA / SRP</text>

  ${box(112, 246, 108, 70, { fill: IC.tirFill, stroke: IC.tirStroke, sw: 1.3, rx: 6 })}
  <text x="166" y="272" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.2" font-weight="700" fill="${IC.tirInk}">共享 CLIP</text>
  <text x="166" y="289" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10.2" fill="${IC.ink}">ViT-B/16 (冻结)</text>
  <text x="166" y="305" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.2" fill="${IC.subInk}">+ PFA / SRP</text>

  <!-- Subtle shared-weight link -->
  <line x1="166" y1="128" x2="166" y2="152" stroke="#9CA3AF" stroke-width="1" stroke-dasharray="2.5,2"/>
  <line x1="166" y1="222" x2="166" y2="246" stroke="#9CA3AF" stroke-width="1" stroke-dasharray="2.5,2"/>

  <!-- Straight arrows -> Vertical Token Columns -->
  <line x1="220" y1="93" x2="250" y2="93" stroke="${IC.rgbStroke}" stroke-width="1.3" marker-end="url(#arr-rgb)"/>
  <line x1="220" y1="187" x2="250" y2="187" stroke="${IC.nirStroke}" stroke-width="1.3" marker-end="url(#arr-nir)"/>
  <line x1="220" y1="281" x2="250" y2="281" stroke="${IC.tirStroke}" stroke-width="1.3" marker-end="url(#arr-tir)"/>

  <!-- 3 Clean Modality Token Columns -->
  ${tokenColumn(258, 60, IC.rgbToken, IC.rgbStroke, { count: 5, cell: 11.5, gap: 2 })}
  ${tokenColumn(258, 154, IC.nirToken, IC.nirStroke, { count: 5, cell: 11.5, gap: 2 })}
  ${tokenColumn(258, 248, IC.tirToken, IC.tirStroke, { count: 5, cell: 11.5, gap: 2 })}
  <text x="264" y="51" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10.5" font-style="italic" font-weight="700" fill="${IC.ink}">X<tspan dy="-3" font-size="7.2" font-style="normal">(m)</tspan></text>

  <!-- ===== ULTRA-CLEAN COLLECTOR BRACKET (Zero Spaghetti Crossings!) ===== -->
  <!-- Collect 3 token streams cleanly into 2 horizontal lanes: Upper = Local Patches x^(m), Lower = CLS c^(m) -->
  <path d="M 278 93 L 298 93 L 298 281 L 278 281" fill="none" stroke="${IC.ink}" stroke-width="1.15"/>
  <line x1="278" y1="187" x2="298" y2="187" stroke="${IC.ink}" stroke-width="1.15"/>

  <!-- Split from collector midpoint (x=298, y=187) to Upper Lane (y=96) and Lower Lane (y=282) -->
  <path d="M 298 187 L 324 187 L 324 96 L 352 96" fill="none" stroke="${IC.ink}" stroke-width="1.3" marker-end="url(#arr-blk)"/>
  <path d="M 324 187 L 324 282 L 352 282" fill="none" stroke="${IC.ink}" stroke-width="1.3" marker-end="url(#arr-blk)"/>

  <!-- UPPER LANE: Local Patch Sequence -> MA -> Mean Pool -->
  ${box(356, 74, 114, 44, { fill: IC.neutralFill, stroke: IC.ink, sw: 1.15, rx: 6 })}
  <text x="413" y="93" text-anchor="middle" font-family="${FONT_ZH}" font-size="11" font-weight="700" fill="${IC.ink}">局部图块 <tspan font-family="${FONT_SERIF}" font-style="italic">x</tspan><tspan dy="-3" font-size="7.5" font-family="${FONT_SERIF}">(m)</tspan></text>
  <text x="413" y="110" text-anchor="middle" font-family="${FONT_SERIF}" font-size="9.8" fill="${IC.subInk}">(<tspan font-style="italic">N</tspan> × <tspan font-style="italic">D</tspan>)</text>

  <line x1="470" y1="96" x2="508" y2="96" stroke="${IC.ink}" stroke-width="1.3" marker-end="url(#arr-blk)"/>

  ${box(512, 68, 134, 56, { fill: IC.trainFill, stroke: IC.trainStroke, sw: 1.35, rx: 7, dash: '5,3' })}
  <text x="579" y="91" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.8" font-weight="700" fill="${IC.trainInk}">MA 状态空间扫描</text>
  <text x="579" y="110" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.6" fill="${IC.subInk}">2层模态内/间 · 式 (2-5)</text>

  <line x1="646" y1="96" x2="684" y2="96" stroke="${IC.ink}" stroke-width="1.3" marker-end="url(#arr-blk)"/>
  ${opCircle(698, 96, 'A', { fill: IC.opAvgFill, stroke: IC.opAvgStroke, r: 11.5 })}
  <text x="698" y="76" text-anchor="middle" font-family="${FONT_SERIF}" font-size="11" font-style="italic" font-weight="700" fill="${IC.ink}">x&#x0302;<tspan dy="-3" font-size="7.5" font-style="normal">(m)</tspan></text>
  <line x1="688" y1="65.5" x2="695" y2="65.5" stroke="${IC.ink}" stroke-width="0.9"/>

  <!-- MIDDLE BRANCH: Clean single drop from x^(m) -> MS-MoE -> (+) -->
  <circle cx="413" cy="118" r="2.6" fill="${IC.amberStroke}"/>
  <path d="M 413 118 L 413 190 L 508 190" fill="none" stroke="${IC.amberStroke}" stroke-width="1.55" marker-end="url(#arr-amb)"/>

  ${box(512, 160, 134, 60, { fill: IC.amberFill, stroke: IC.amberStroke, sw: 1.65, rx: 7, dash: '5,3' })}
  <text x="579" y="185" text-anchor="middle" font-family="${FONT_ZH}" font-size="12.2" font-weight="700" fill="${IC.amberInk}">MS-MoE 分支</text>
  <text x="579" y="205" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.8" fill="${IC.ink}">三模态共享 · 见 (b)</text>

  <path d="M 646 190 L 698 190 L 698 267" fill="none" stroke="${IC.amberStroke}" stroke-width="1.55" marker-end="url(#arr-amb)"/>
  <text x="676" y="183" text-anchor="middle" font-family="${FONT_SERIF}" font-size="11" font-style="italic" font-weight="700" fill="${IC.amberInk}">f<tspan dy="2" font-size="7.8" font-style="normal">moe</tspan></text>

  <!-- LOWER LANE: Global CLS c^(m) -> (+) -> Enhanced CLS c_tilde^(m) -->
  ${box(356, 260, 114, 44, { fill: IC.neutralFill, stroke: IC.ink, sw: 1.15, rx: 6 })}
  <text x="413" y="279" text-anchor="middle" font-family="${FONT_ZH}" font-size="11" font-weight="700" fill="${IC.ink}">全局 CLS <tspan font-family="${FONT_SERIF}" font-style="italic">c</tspan><tspan dy="-3" font-size="7.5" font-family="${FONT_SERIF}">(m)</tspan></text>
  <text x="413" y="296" text-anchor="middle" font-family="${FONT_SERIF}" font-size="9.8" fill="${IC.subInk}">(<tspan font-style="italic">D</tspan>)</text>

  <line x1="470" y1="282" x2="682" y2="282" stroke="${IC.ink}" stroke-width="1.3" marker-end="url(#arr-blk)"/>
  ${opCircle(698, 282, '+', { fill: '#FFFFFF', stroke: IC.amberStroke, r: 12, fontSize: 14 })}
  <text x="698" y="310" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.8" fill="${IC.amberInk}">CLS 残差更新</text>

  <!-- Two clean parallel lines entering AAM Readout -->
  <path d="M 710 96 L 758 96 L 758 148 L 774 148" fill="none" stroke="${IC.ink}" stroke-width="1.3" marker-end="url(#arr-blk)"/>
  <path d="M 710 282 L 758 282 L 758 232 L 774 232" fill="none" stroke="${IC.ink}" stroke-width="1.3" marker-end="url(#arr-blk)"/>
  <text x="734" y="273" text-anchor="middle" font-family="${FONT_SERIF}" font-size="11.2" font-style="italic" font-weight="700" fill="${IC.ink}">c&#x0303;<tspan dy="-3" font-size="7.5" font-style="normal">(m)</tspan></text>

  <!-- AAM Readout -->
  ${box(778, 96, 114, 188, { fill: IC.frozenFill, stroke: IC.ink, sw: 1.3, rx: 7 })}
  <text x="835" y="156" text-anchor="middle" font-family="${FONT_ZH}" font-size="12" font-weight="700" fill="${IC.ink}">AAM 融合读出</text>
  <text x="835" y="180" text-anchor="middle" font-family="${FONT_ZH}" font-size="10" fill="${IC.subInk}">拼接 → LN</text>
  <text x="835" y="198" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10.4" fill="${IC.ink}">→ LinearRed<tspan dy="2" font-size="7.5" font-style="italic">m</tspan></text>
  <text x="835" y="220" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.6" fill="${IC.subInk}">三模态串联</text>
  <text x="835" y="240" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.2" fill="${IC.mutedInk}">式 (3-10)–(3-11)</text>

  <!-- Output 3-color bar F_fuse -->
  <line x1="892" y1="190" x2="928" y2="190" stroke="${IC.ink}" stroke-width="1.4" marker-end="url(#arr-blk)"/>
  <g transform="translate(932, 145)">
    <rect x="0" y="0" width="16" height="30" rx="2" fill="${IC.rgbToken}" stroke="${IC.rgbStroke}" stroke-width="1.15"/>
    <rect x="0" y="30" width="16" height="30" rx="2" fill="${IC.nirToken}" stroke="${IC.nirStroke}" stroke-width="1.15"/>
    <rect x="0" y="60" width="16" height="30" rx="2" fill="${IC.tirToken}" stroke="${IC.tirStroke}" stroke-width="1.15"/>
  </g>
  <text x="986" y="185" text-anchor="middle" font-family="${FONT_SERIF}" font-size="12.5" font-style="italic" font-weight="700" fill="${IC.ink}">F<tspan dy="2.5" font-size="8.5" font-style="normal">fuse</tspan></text>
  <text x="986" y="205" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.6" fill="${IC.subInk}">(3<tspan font-family="${FONT_SERIF}" font-style="italic">D</tspan>=1536)</text>

  <!-- ==================== PANEL (b): Inside MS-MoE (Zero Clutter) ==================== -->
  <text x="20" y="382" font-family="${FONT_ZH}" font-size="14" font-weight="700" fill="${IC.ink}">(b) MS-MoE 内部机制：16×8 行优先一维多尺度分组、残差专家与样本条件门控（式 3-1 至 3-5）</text>

  <!-- Left: Real Pedestrian 16x8 Grid -->
  <text x="64" y="416" text-anchor="middle" font-family="${FONT_ZH}" font-size="11" font-weight="700" fill="${IC.ink}">16×8 图块网格</text>
  <text x="64" y="431" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10" fill="${IC.subInk}">(<tspan font-style="italic">N</tspan> = 128)</text>
  ${buildRealPedestrianGrid(27, 440, 9.2)}
  <text x="64" y="604" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.2" fill="${IC.subInk}">橙框示意前 16 块</text>

  <!-- Clean Flattening Bus -->
  <line x1="103" y1="514" x2="164" y2="514" stroke="${IC.ink}" stroke-width="1.3"/>
  <text x="134" y="506" text-anchor="middle" font-family="${FONT_ZH}" font-size="10" fill="${IC.subInk}">按行展平</text>
  <path d="M 164 514 L 164 442 L 184 442" fill="none" stroke="${IC.rgbStroke}" stroke-width="1.3" marker-end="url(#arr-rgb)"/>
  <line x1="164" y1="514" x2="184" y2="514" stroke="${IC.nirStroke}" stroke-width="1.3" marker-end="url(#arr-nir)"/>
  <path d="M 164 514 L 164 586 L 184 586" fill="none" stroke="${IC.tirStroke}" stroke-width="1.3" marker-end="url(#arr-tir)"/>

  <!-- 3 Exact 16-Cell 1D Grouped Strips -->
  <text x="262" y="429" text-anchor="middle" font-family="${FONT_ZH}" font-size="10.8" font-weight="700" fill="${IC.rgbInk}"><tspan font-family="${FONT_SERIF}" font-style="italic">s</tspan> = 4（半行，每组 4 块）</text>
  ${buildScaleStrip(188, 435.5, 4, IC.rgbToken, '#F2F8EE', IC.rgbStroke, IC.rgbInk)}

  <text x="262" y="501" text-anchor="middle" font-family="${FONT_ZH}" font-size="10.8" font-weight="700" fill="${IC.nirInk}"><tspan font-family="${FONT_SERIF}" font-style="italic">s</tspan> = 8（整行，每组 8 块）</text>
  ${buildScaleStrip(188, 507.5, 8, IC.nirToken, '#EEF3FA', IC.nirStroke, IC.nirInk)}

  <text x="262" y="573" text-anchor="middle" font-family="${FONT_ZH}" font-size="10.8" font-weight="700" fill="${IC.tirInk}"><tspan font-family="${FONT_SERIF}" font-style="italic">s</tspan> = 16（两行，每组 16 块）</text>
  ${buildScaleStrip(188, 579.5, 16, IC.tirToken, IC.tirFill, IC.tirStroke, IC.tirInk)}

  <!-- Strips -> Conv1d + GAP -->
  <line x1="336" y1="442" x2="358" y2="442" stroke="${IC.rgbStroke}" stroke-width="1.3" marker-end="url(#arr-rgb)"/>
  <line x1="336" y1="514" x2="358" y2="514" stroke="${IC.nirStroke}" stroke-width="1.3" marker-end="url(#arr-nir)"/>
  <line x1="336" y1="586" x2="358" y2="586" stroke="${IC.tirStroke}" stroke-width="1.3" marker-end="url(#arr-tir)"/>

  ${box(362, 421, 130, 42, { fill: IC.rgbFill, stroke: IC.rgbStroke, sw: 1.25, rx: 6 })}
  <text x="427" y="438" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10.2" font-weight="700" fill="${IC.ink}">Conv1d(k=4, stride=4)</text>
  <text x="427" y="454" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.5" fill="${IC.rgbInk}">+ 全局均值池化</text>

  ${box(362, 493, 130, 42, { fill: IC.nirFill, stroke: IC.nirStroke, sw: 1.25, rx: 6 })}
  <text x="427" y="510" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10.2" font-weight="700" fill="${IC.ink}">Conv1d(k=8, stride=8)</text>
  <text x="427" y="526" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.5" fill="${IC.nirInk}">+ 全局均值池化</text>

  ${box(362, 565, 130, 42, { fill: IC.tirFill, stroke: IC.tirStroke, sw: 1.25, rx: 6 })}
  <text x="427" y="582" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10" font-weight="700" fill="${IC.ink}">Conv1d(k=16, stride=16)</text>
  <text x="427" y="598" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.5" fill="${IC.tirInk}">+ 全局均值池化</text>

  <!-- Summary vectors z_4, z_8, z_16 + Gating tap -->
  <line x1="492" y1="442" x2="532" y2="442" stroke="${IC.rgbStroke}" stroke-width="1.3" marker-end="url(#arr-rgb)"/>
  <line x1="492" y1="514" x2="532" y2="514" stroke="${IC.nirStroke}" stroke-width="1.3" marker-end="url(#arr-nir)"/>
  <line x1="492" y1="586" x2="532" y2="586" stroke="${IC.tirStroke}" stroke-width="1.3" marker-end="url(#arr-tir)"/>

  <circle cx="513" cy="442" r="2.4" fill="${IC.rgbStroke}"/>
  <circle cx="513" cy="514" r="2.4" fill="${IC.nirStroke}"/>
  <circle cx="513" cy="586" r="2.4" fill="${IC.tirStroke}"/>
  <line x1="513" y1="442" x2="513" y2="634" stroke="${IC.ink}" stroke-width="1.25" marker-end="url(#arr-blk)"/>

  <rect x="536" y="430" width="11" height="24" rx="2" fill="${IC.rgbToken}" stroke="${IC.rgbStroke}" stroke-width="1.1"/>
  <text x="541.5" y="467" text-anchor="middle" font-family="${FONT_SERIF}" font-size="11" font-style="italic" font-weight="700" fill="${IC.rgbInk}">z<tspan dy="2" font-size="8" font-style="normal">4</tspan></text>

  <rect x="536" y="502" width="11" height="24" rx="2" fill="${IC.nirToken}" stroke="${IC.nirStroke}" stroke-width="1.1"/>
  <text x="541.5" y="539" text-anchor="middle" font-family="${FONT_SERIF}" font-size="11" font-style="italic" font-weight="700" fill="${IC.nirInk}">z<tspan dy="2" font-size="8" font-style="normal">8</tspan></text>

  <rect x="536" y="574" width="11" height="24" rx="2" fill="${IC.tirToken}" stroke="${IC.tirStroke}" stroke-width="1.1"/>
  <text x="541.5" y="611" text-anchor="middle" font-family="${FONT_SERIF}" font-size="11" font-style="italic" font-weight="700" fill="${IC.tirInk}">z<tspan dy="2" font-size="8" font-style="normal">16</tspan></text>

  <!-- z_k -> Experts -->
  <line x1="547" y1="442" x2="572" y2="442" stroke="${IC.rgbStroke}" stroke-width="1.3" marker-end="url(#arr-rgb)"/>
  <line x1="547" y1="514" x2="572" y2="514" stroke="${IC.nirStroke}" stroke-width="1.3" marker-end="url(#arr-nir)"/>
  <line x1="547" y1="586" x2="572" y2="586" stroke="${IC.tirStroke}" stroke-width="1.3" marker-end="url(#arr-tir)"/>

  ${buildExpertBox(576, 417, 1, IC.rgbFill, IC.rgbStroke, IC.rgbInk)}
  ${buildExpertBox(576, 489, 2, IC.nirFill, IC.nirStroke, IC.nirInk)}
  ${buildExpertBox(576, 561, 3, IC.tirFill, IC.tirStroke, IC.tirInk)}

  <text x="704" y="436" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10.8" font-style="italic" font-weight="700" fill="${IC.rgbInk}">h<tspan dy="2" font-size="7.8" font-style="normal">1</tspan></text>
  <text x="704" y="508" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10.8" font-style="italic" font-weight="700" fill="${IC.nirInk}">h<tspan dy="2" font-size="7.8" font-style="normal">2</tspan></text>
  <text x="704" y="580" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10.8" font-style="italic" font-weight="700" fill="${IC.tirInk}">h<tspan dy="2" font-size="7.8" font-style="normal">3</tspan></text>

  <!-- Sample-Conditional Gating Network -->
  ${box(394, 638, 246, 52, { fill: IC.amberFill, stroke: IC.amberStroke, sw: 1.35, rx: 7 })}
  <text x="517" y="659" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.2" font-weight="700" fill="${IC.amberInk}">样本条件门控网络（式 3-4）</text>
  <text x="517" y="678" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10.2" fill="${IC.ink}">Concat(3<tspan font-style="italic">D</tspan>) → MLP(768) → Softmax(<tspan font-style="italic">τ</tspan>=0.7)</text>

  <!-- Clean gating weight bars w_1, w_2, w_3 -> Fusion -->
  <line x1="640" y1="664" x2="668" y2="664" stroke="${IC.amberStroke}" stroke-width="1.35" marker-end="url(#arr-amb)"/>
  ${box(672, 641, 66, 46, { fill: '#FFFFFF', stroke: IC.amberStroke, sw: 1.1, rx: 5 })}
  <rect x="680" y="648" width="22" height="8" rx="1.5" fill="${IC.rgbToken}" stroke="${IC.rgbStroke}" stroke-width="0.8"/>
  <text x="719" y="655" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10" font-style="italic" font-weight="700" fill="${IC.rgbInk}">w<tspan dy="1.8" font-size="7.2" font-style="normal">1</tspan></text>
  <rect x="680" y="660" width="14" height="8" rx="1.5" fill="${IC.nirToken}" stroke="${IC.nirStroke}" stroke-width="0.8"/>
  <text x="719" y="667" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10" font-style="italic" font-weight="700" fill="${IC.nirInk}">w<tspan dy="1.8" font-size="7.2" font-style="normal">2</tspan></text>
  <rect x="680" y="672" width="10" height="8" rx="1.5" fill="${IC.tirToken}" stroke="${IC.tirStroke}" stroke-width="0.8"/>
  <text x="719" y="679" text-anchor="middle" font-family="${FONT_SERIF}" font-size="10" font-style="italic" font-weight="700" fill="${IC.tirInk}">w<tspan dy="1.8" font-size="7.2" font-style="normal">3</tspan></text>

  <path d="M 738 664 L 824 664 L 824 584" fill="none" stroke="${IC.amberStroke}" stroke-width="1.45" marker-end="url(#arr-amb)"/>

  <!-- 3 Experts -> Fusion Projection -->
  <path d="M 690 442 L 724 442 L 724 488 L 758 488" fill="none" stroke="${IC.rgbStroke}" stroke-width="1.35" marker-end="url(#arr-rgb)"/>
  <line x1="690" y1="514" x2="758" y2="514" stroke="${IC.nirStroke}" stroke-width="1.35" marker-end="url(#arr-nir)"/>
  <path d="M 690 586 L 724 586 L 724 540 L 758 540" fill="none" stroke="${IC.tirStroke}" stroke-width="1.35" marker-end="url(#arr-tir)"/>

  <!-- Fusion Projection Box -->
  ${box(762, 456, 124, 124, { fill: IC.trainFill, stroke: IC.trainStroke, sw: 1.45, rx: 7, dash: '5,3' })}
  <text x="824" y="484" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.5" font-weight="700" fill="${IC.trainInk}">密集加权与</text>
  <text x="824" y="501" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.5" font-weight="700" fill="${IC.trainInk}">融合投影 Φ(·)</text>
  <text x="824" y="527" text-anchor="middle" font-family="${FONT_SERIF}" font-size="11.8" font-weight="700" fill="${IC.ink}">Φ(Σ<tspan dy="2.2" font-size="8" font-style="italic">k</tspan><tspan dy="-2.2"> </tspan><tspan font-style="italic">w</tspan><tspan dy="2.2" font-size="8" font-style="italic">k</tspan><tspan dy="-2.2"> </tspan><tspan font-style="italic">h</tspan><tspan dy="2.2" font-size="8" font-style="italic">k</tspan><tspan dy="-2.2">)</tspan></text>
  <text x="824" y="551" text-anchor="middle" font-family="${FONT_SERIF}" font-size="9.2" fill="${IC.subInk}">Linear→LN→GELU</text>
  <text x="824" y="570" text-anchor="middle" font-family="${FONT_ZH}" font-size="9" fill="${IC.mutedInk}">式 (3-5)</text>

  <!-- Final Output Residual f_moe -->
  <line x1="886" y1="518" x2="918" y2="518" stroke="${IC.ink}" stroke-width="1.4" marker-end="url(#arr-blk)"/>
  <g transform="translate(922, 510)">
    <rect x="0" y="0" width="15" height="15" rx="2" fill="${IC.rgbToken}" stroke="${IC.rgbStroke}" stroke-width="1"/>
    <rect x="15" y="0" width="15" height="15" rx="2" fill="${IC.nirToken}" stroke="${IC.nirStroke}" stroke-width="1"/>
    <rect x="30" y="0" width="15" height="15" rx="2" fill="${IC.tirToken}" stroke="${IC.tirStroke}" stroke-width="1"/>
  </g>
  <text x="945" y="544" text-anchor="middle" font-family="${FONT_ZH}" font-size="11" font-weight="700" fill="${IC.ink}">残差 <tspan font-family="${FONT_SERIF}" font-style="italic">f</tspan><tspan dy="2.2" font-size="8" font-family="${FONT_SERIF}">moe</tspan></text>
  <text x="945" y="561" text-anchor="middle" font-family="${FONT_SERIF}" font-size="9.6" fill="${IC.subInk}">(<tspan font-style="italic">D</tspan> = 512)</text>

  <!-- Clean 1-line minimalist symbol footer (ZERO emoji!) -->
  <line x1="20" y1="704" x2="1020" y2="704" stroke="#E5E7EB" stroke-width="1"/>
  <rect x="24" y="713" width="11" height="11" rx="2" fill="#FFFFFF" stroke="${IC.ink}" stroke-width="1.0"/>
  <text x="29.5" y="722.5" text-anchor="middle" font-family="${FONT_SERIF}" font-size="11" font-weight="700" fill="${IC.ink}">*</text>
  <text x="41" y="722.5" font-family="${FONT_ZH}" font-size="9.6" fill="${IC.subInk}">CLS 标记</text>
  ${opCircle(116, 718.5, 'A', { fill: IC.opAvgFill, stroke: IC.opAvgStroke, r: 7, fontSize: 8.5 })}
  <text x="128" y="722.5" font-family="${FONT_ZH}" font-size="9.6" fill="${IC.subInk}">均值池化</text>
  ${opCircle(194, 718.5, '+', { fill: '#FFFFFF', stroke: IC.amberStroke, r: 7, fontSize: 9.5 })}
  <text x="206" y="722.5" font-family="${FONT_ZH}" font-size="9.6" fill="${IC.subInk}">残差相加</text>
  <rect x="274" y="713" width="18" height="11" rx="2" fill="${IC.trainFill}" stroke="${IC.trainStroke}" stroke-width="1.1" stroke-dasharray="3,2"/>
  <text x="298" y="722.5" font-family="${FONT_ZH}" font-size="9.6" fill="${IC.subInk}">虚线框：核心可训练聚合/增强模块</text>
  <text x="1016" y="722.5" text-anchor="end" font-family="${FONT_ZH}" font-size="9.4" fill="${IC.mutedInk}">三模态共享 CLIP 主体与 MS-MoE 参数</text>
</svg>
`;

writeIdeaSvgAndHtml('fig3_1_ms_moe_idea', svg, W, H);
console.log('Built clean de-AI Fig 3-1.');
