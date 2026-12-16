import {
  IC, FONT_ZH, FONT_MONO, ideaCropUri,
  box, writeIdeaSvgAndHtml
} from './design_tokens_idea.mjs';

// Pure white borderless IDEA-style lossless retrieval strips (Fig 4-2a & 4-2b)
// Crop width = 2018 px; tile centers in crop coords: x_center(k) = k * 188 + 69
const stripW = 918;
const scale = stripW / 2018;
const rowH = Math.round(274 * scale); // 125 px
const leftX = 68;
const colCenter = k => leftX + (k * 188 + 69) * scale;
const sepX = (colCenter(0) + colCenter(1)) / 2;

// -------- Fig 4-2a: RGBNT201 Query 000279 (8/10 hits) --------
const rgbA = ideaCropUri('fig4_2a_rgb.png');
const nirA = ideaCropUri('fig4_2a_nir.png');
const tirA = ideaCropUri('fig4_2a_tir.png');

const idsA = ['000279','000279','000279','000279','000279','000279','000279','000279','000279','000277','000283'];
const statusA = ['q','ok','ok','ok','ok','ok','ok','ok','ok','err','err'];

const WA = 1000;
const HA = 500;
const rowY = [66, 66 + rowH + 10, 66 + (rowH + 10) * 2];
const mods = [
  { name: 'RGB', sub: '可见光', fill: IC.rgbFill, stroke: IC.rgbStroke, ink: IC.rgbInk },
  { name: 'NIR', sub: '近红外', fill: IC.nirFill, stroke: IC.nirStroke, ink: IC.nirInk },
  { name: 'TIR', sub: '热红外', fill: IC.tirFill, stroke: IC.tirStroke, ink: IC.tirInk },
];

const svgA = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${WA}" height="${HA}" viewBox="0 0 ${WA} ${HA}">
  <rect x="0" y="0" width="${WA}" height="${HA}" fill="${IC.bg}"/>

  <!-- Top header & legend on pure white canvas -->
  <text x="16" y="24" font-family="${FONT_ZH}" font-size="12.8" font-weight="700" fill="${IC.ink}">RGBNT201 行人检索案例（查询 ID：000279，Top-10 命中 8/10）</text>
  <g transform="translate(692, 12)">
    <rect x="0" y="2" width="11" height="11" rx="2" fill="none" stroke="#2563EB" stroke-width="2"/>
    <text x="16" y="11.5" font-family="${FONT_ZH}" font-size="10.4" fill="${IC.subInk}">查询样本</text>
    <rect x="78" y="2" width="11" height="11" rx="2" fill="none" stroke="#16A34A" stroke-width="2"/>
    <text x="94" y="11.5" font-family="${FONT_ZH}" font-size="10.4" fill="${IC.subInk}">同身份命中</text>
    <rect x="170" y="2" width="11" height="11" rx="2" fill="none" stroke="#DC2626" stroke-width="2"/>
    <text x="186" y="11.5" font-family="${FONT_ZH}" font-size="10.4" fill="${IC.subInk}">异身份错排</text>
  </g>
  <line x1="16" y1="33" x2="986" y2="33" stroke="#E5E7EB" stroke-width="1"/>

  <!-- Column headers -->
  ${idsA.map((id, k) => {
    const cx = colCenter(k);
    const title = k === 0 ? '三谱查询' : `第 ${k} 位`;
    const color = statusA[k] === 'q' ? IC.nirInk : (statusA[k] === 'ok' ? IC.rgbInk : IC.tirInk);
    return `
      <text x="${cx.toFixed(1)}" y="49" text-anchor="middle" font-family="${FONT_ZH}" font-size="10.5" font-weight="700" fill="${color}">${title}</text>
      <text x="${cx.toFixed(1)}" y="61" text-anchor="middle" font-family="${FONT_MONO}" font-size="9.2" fill="${statusA[k] === 'err' ? IC.tirInk : IC.mutedInk}">${id}</text>
    `;
  }).join('\n')}

  <!-- 3 Modality Rows (IDEA triad colored left badges + 100% lossless real pixels) -->
  ${[rgbA, nirA, tirA].map((uri, r) => `
    ${box(16, rowY[r] + 35, 42, 54, { fill: mods[r].fill, stroke: mods[r].stroke, sw: 1.1, rx: 5 })}
    <text x="37" y="${rowY[r] + 58}" text-anchor="middle" font-family="${FONT_ZH}" font-size="11" font-weight="700" fill="${mods[r].ink}">${mods[r].name}</text>
    <text x="37" y="${rowY[r] + 75}" text-anchor="middle" font-family="${FONT_ZH}" font-size="9" fill="${mods[r].ink}">${mods[r].sub}</text>
    <image x="${leftX}" y="${rowY[r]}" width="${stripW}" height="${rowH}" preserveAspectRatio="none" href="${uri}"/>
  `).join('\n')}

  <!-- Vertical separator on top of gutter -->
  <line x1="${sepX.toFixed(1)}" y1="40" x2="${sepX.toFixed(1)}" y2="${rowY[2] + rowH}" stroke="#9CA3AF" stroke-width="1.1" stroke-dasharray="3,2.5"/>

  <text x="16" y="${HA - 14}" font-family="${FONT_ZH}" font-size="9.6" fill="${IC.mutedInk}">注：像素取自原始归档排序图（文本融合系数 0.05），未改动图像内容；归档脚本优先选取 Top-10 含真匹配的查询。</text>
</svg>
`;
writeIdeaSvgAndHtml('fig4_2a_rgbnt201_idea', svgA, WA, HA);

// -------- Fig 4-2b: RGBNT100 Query 000598 (10/10 hits; fixes 'RGB Query' mislabel) --------
const compB = ideaCropUri('fig4_2b_composite.png');
const WB = 1000;
const HB = 224;
const rowYB = 66;

const svgB = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${WB}" height="${HB}" viewBox="0 0 ${WB} ${HB}">
  <rect x="0" y="0" width="${WB}" height="${HB}" fill="${IC.bg}"/>

  <text x="16" y="24" font-family="${FONT_ZH}" font-size="12.8" font-weight="700" fill="${IC.ink}">RGBNT100 车辆检索案例（查询 ID：000598，Top-10 命中 10/10）</text>
  <g transform="translate(656, 12)">
    <rect x="0" y="2" width="11" height="11" rx="2" fill="none" stroke="#2563EB" stroke-width="2"/>
    <text x="16" y="11.5" font-family="${FONT_ZH}" font-size="10.4" fill="${IC.subInk}">三谱查询</text>
    <rect x="76" y="2" width="11" height="11" rx="2" fill="none" stroke="#16A34A" stroke-width="2"/>
    <text x="92" y="11.5" font-family="${FONT_ZH}" font-size="10.4" fill="${IC.subInk}">同身份命中</text>
    <text x="168" y="11.5" font-family="${FONT_ZH}" font-size="9.8" fill="${IC.mutedInk}">单格左至右：RGB | NIR | TIR</text>
  </g>
  <line x1="16" y1="33" x2="986" y2="33" stroke="#E5E7EB" stroke-width="1"/>

  ${Array.from({ length: 11 }, (_, k) => {
    const cx = colCenter(k);
    const title = k === 0 ? '三谱查询' : `第 ${k} 位`;
    const color = k === 0 ? IC.nirInk : IC.rgbInk;
    return `
      <text x="${cx.toFixed(1)}" y="49" text-anchor="middle" font-family="${FONT_ZH}" font-size="10.5" font-weight="700" fill="${color}">${title}</text>
      <text x="${cx.toFixed(1)}" y="61" text-anchor="middle" font-family="${FONT_MONO}" font-size="9.2" fill="${IC.mutedInk}">000598</text>
    `;
  }).join('\n')}

  <!-- Tri-modality composite badge with RGB/NIR/TIR top color accent bar -->
  ${box(16, rowYB + 28, 42, 68, { fill: IC.neutralFill, stroke: IC.frozenStroke, sw: 1.05, rx: 5 })}
  <rect x="17" y="${rowYB + 29}" width="13.3" height="4.5" rx="1" fill="${IC.rgbStroke}"/>
  <rect x="30.3" y="${rowYB + 29}" width="13.4" height="4.5" fill="${IC.nirStroke}"/>
  <rect x="43.7" y="${rowYB + 29}" width="13.3" height="4.5" rx="1" fill="${IC.tirStroke}"/>
  <text x="37" y="${rowYB + 53}" text-anchor="middle" font-family="${FONT_ZH}" font-size="10.5" font-weight="700" fill="${IC.ink}">三谱</text>
  <text x="37" y="${rowYB + 69}" text-anchor="middle" font-family="${FONT_ZH}" font-size="10.5" font-weight="700" fill="${IC.ink}">拼接</text>
  <text x="37" y="${rowYB + 85}" text-anchor="middle" font-family="${FONT_MONO}" font-size="8.4" fill="${IC.subInk}">R|N|T</text>

  <image x="${leftX}" y="${rowYB}" width="${stripW}" height="${rowH}" preserveAspectRatio="none" href="${compB}"/>

  <line x1="${sepX.toFixed(1)}" y1="40" x2="${sepX.toFixed(1)}" y2="${rowYB + rowH}" stroke="#9CA3AF" stroke-width="1.1" stroke-dasharray="3,2.5"/>

  <text x="16" y="${HB - 12}" font-family="${FONT_ZH}" font-size="9.5" fill="${IC.mutedInk}">注：单格内并排呈现 RGB、NIR、TIR 三谱拼接原图（已修正原归档脚本的“RGB Query”误标），与模型三路输入张量口径独立说明。</text>
</svg>
`;
writeIdeaSvgAndHtml('fig4_2b_rgbnt100_idea', svgB, WB, HB);
console.log('Built IDEA-style Fig 4-2a and 4-2b.');
