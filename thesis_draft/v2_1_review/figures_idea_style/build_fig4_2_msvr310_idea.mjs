import fs from 'node:fs';
import path from 'node:path';
import {
  ORIG_FIG_DIR, IC, FONT_ZH, FONT_MONO,
  box, writeIdeaSvgAndHtml
} from './design_tokens_idea.mjs';

// Read verified CSV strictly from figures/fig4_msvr310_figure_revision.csv
const csvText = fs.readFileSync(path.join(ORIG_FIG_DIR, 'fig4_msvr310_figure_revision.csv'), 'utf8').replace(/^\uFEFF/, '');
const lines = csvText.trim().split(/\r?\n/);
const data = lines.slice(1).map(l => {
  const [label, e30, e60] = l.split(',').map(s => s.trim());
  return { label, e30: Number(e30), e60: Number(e60) };
});

const base = data.find(d => d.label === '基线');
if (!base) throw new Error('Baseline row missing in CSV');

const items = data.filter(d => d.label !== '基线').map(d => ({
  label: d.label === '仅文本 0.03'
    ? '仅文本 0.03（含模态引导）'
    : (d.label === '仅文本 0.005'
      ? '仅文本 0.005（含模态引导）'
      : '视觉 MoE + 文本 0.005 联合'),
  e30: d.e30,
  e60: d.e60,
  d30: Number((d.e30 - base.e30).toFixed(1)),
  d60: Number((d.e60 - base.e60).toFixed(1)),
}));

const W = 860;
const H = 316;

// Diverging horizontal bar chart geometry on pure white borderless canvas
const plotL = 228;
const plotR = 836;
const plotT = 62;
const plotB = 248;
const xMin = -8.4;
const xMax = 8.4;
const xPos = v => plotL + ((v - xMin) / (xMax - xMin)) * (plotR - plotL);
const xZero = xPos(0);

const ticks = [-8, -6, -4, -2, 0, 2, 4, 6, 8];
const rowCenters = [98, 158, 218];
const barH = 18;
const barGap = 4;

const fmtDelta = v => (v > 0 ? `+${v.toFixed(1)}` : `−${Math.abs(v).toFixed(1)}`);

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect x="0" y="0" width="${W}" height="${H}" fill="${IC.bg}"/>

  <!-- Top Legend (clean, de-AI, IDEA color grammar) -->
  <g>
    <rect x="174" y="21" width="14" height="10" rx="2" fill="${IC.tirStroke}"/>
    <text x="194" y="30" font-family="${FONT_ZH}" font-size="11" font-weight="600" fill="${IC.ink}">第 30 轮负向差值</text>

    <rect x="306" y="21" width="14" height="10" rx="2" fill="${IC.tirFill}" stroke="${IC.tirStroke}" stroke-width="1.3"/>
    <text x="326" y="30" font-family="${FONT_ZH}" font-size="11" fill="${IC.subInk}">第 60 轮负向差值</text>

    <rect x="444" y="21" width="14" height="10" rx="2" fill="${IC.rgbStroke}"/>
    <text x="464" y="30" font-family="${FONT_ZH}" font-size="11" font-weight="600" fill="${IC.ink}">第 30 轮正向增益</text>

    <rect x="576" y="21" width="14" height="10" rx="2" fill="${IC.rgbFill}" stroke="${IC.rgbStroke}" stroke-width="1.3"/>
    <text x="596" y="30" font-family="${FONT_ZH}" font-size="11" fill="${IC.subInk}">第 60 轮正向增益</text>
  </g>

  <!-- Subtle vertical gridlines -->
  ${ticks.map(t => {
    const x = xPos(t);
    const isZ = t === 0;
    return `
      <line x1="${x.toFixed(1)}" y1="${plotT}" x2="${x.toFixed(1)}" y2="${plotB}" stroke="${isZ ? IC.ink : '#ECEFF3'}" stroke-width="${isZ ? 1.35 : 1}" ${isZ ? '' : ''}/>
      <line x1="${x.toFixed(1)}" y1="${plotB}" x2="${x.toFixed(1)}" y2="${plotB + 5}" stroke="${IC.ink}" stroke-width="1.05"/>
      <text x="${x.toFixed(1)}" y="${plotB + 20}" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.2" font-weight="${isZ ? '700' : '400'}" fill="${IC.ink}">${t > 0 ? '+' + t : (t < 0 ? '−' + Math.abs(t) : '0')}</text>
    `;
  }).join('\n')}

  <!-- Baseline zero reference header -->
  <text x="${xZero.toFixed(1)}" y="${plotT - 7}" text-anchor="middle" font-family="${FONT_ZH}" font-size="10" font-weight="700" fill="${IC.subInk}">同轮基线基准（E30: ${base.e30.toFixed(1)}%，E60: ${base.e60.toFixed(1)}%）</text>

  <!-- Subtle horizontal separator between text-only and joint rows -->
  <line x1="20" y1="188" x2="${plotR}" y2="188" stroke="#D1D5DB" stroke-width="0.95" stroke-dasharray="3,2.5"/>

  <!-- Bars + Labels -->
  ${items.map((it, idx) => {
    const cy = rowCenters[idx];
    const y30 = cy - barH - barGap / 2;
    const y60 = cy + barGap / 2;
    const isPos = it.d30 >= 0;

    const x30Start = isPos ? xZero : xPos(it.d30);
    const w30 = Math.abs(xPos(it.d30) - xZero);
    const x60Start = isPos ? xZero : xPos(it.d60);
    const w60 = Math.abs(xPos(it.d60) - xZero);

    const solidFill = isPos ? IC.rgbStroke : IC.tirStroke;
    const lightFill = isPos ? IC.rgbFill : IC.tirFill;
    const textInk = isPos ? IC.rgbInk : IC.tirInk;

    const lbl30X = isPos ? x30Start + w30 + 6 : x30Start - 6;
    const lbl60X = isPos ? x60Start + w60 + 6 : x60Start - 6;
    const anchor = isPos ? 'start' : 'end';

    return `
      <!-- Row Label -->
      <text x="${plotL - 16}" y="${(cy + 4).toFixed(1)}" text-anchor="end" font-family="${FONT_ZH}" font-size="11.2" font-weight="${isPos ? '700' : '600'}" fill="${isPos ? IC.rgbInk : IC.ink}">${it.label}</text>

      <!-- Epoch 30 bar (solid) -->
      <rect x="${x30Start.toFixed(1)}" y="${y30.toFixed(1)}" width="${w30.toFixed(1)}" height="${barH}" rx="2.5" fill="${solidFill}"/>
      <text x="${lbl30X.toFixed(1)}" y="${(y30 + 12.8).toFixed(1)}" text-anchor="${anchor}" font-family="${FONT_ZH}" font-size="10.2" font-weight="700" fill="${textInk}">E30: ${fmtDelta(it.d30)} pp (${it.e30.toFixed(1)}%)</text>

      <!-- Epoch 60 bar (soft fill + border) -->
      <rect x="${x60Start.toFixed(1)}" y="${y60.toFixed(1)}" width="${w60.toFixed(1)}" height="${barH}" rx="2.5" fill="${lightFill}" stroke="${solidFill}" stroke-width="1.25"/>
      <text x="${lbl60X.toFixed(1)}" y="${(y60 + 12.8).toFixed(1)}" text-anchor="${anchor}" font-family="${FONT_ZH}" font-size="10.0" fill="${IC.subInk}">E60: ${fmtDelta(it.d60)} pp (${it.e60.toFixed(1)}%)</text>
    `;
  }).join('\n')}

  <!-- Clean Bottom X-Axis Line -->
  <line x1="${plotL}" y1="${plotB}" x2="${plotR}" y2="${plotB}" stroke="${IC.ink}" stroke-width="1.1"/>

  <!-- X-axis Title & Footnote -->
  <text x="${xZero.toFixed(1)}" y="${plotB + 42}" text-anchor="middle" font-family="${FONT_ZH}" font-size="12" font-weight="700" fill="${IC.ink}">相对同轮基线的验证 mAP 差值（百分点，pp）</text>
  <text x="20" y="${H - 10}" font-family="${FONT_ZH}" font-size="9.5" fill="${IC.mutedInk}">注：数据严格取自表 4-2（同批次 seed=1111，场景过滤评估）；第 30 轮为联合配置最佳验证轮，第 60 轮为共同训练终点。</text>
</svg>
`;

writeIdeaSvgAndHtml('fig4_2_msvr310_delta_idea', svg, W, H);
console.log('Built IDEA-style Fig 4-2 MSVR310 delta plot.');
