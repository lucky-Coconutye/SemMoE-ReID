import fs from 'node:fs';
import path from 'node:path';
import {
  ORIG_FIG_DIR, IC, FONT_ZH, FONT_MONO,
  box, writeIdeaSvgAndHtml
} from './design_tokens_idea.mjs';

// Read verified CSV strictly from figures/fig3_2_replay_verified.csv
const csvText = fs.readFileSync(path.join(ORIG_FIG_DIR, 'fig3_2_replay_verified.csv'), 'utf8').replace(/^\uFEFF/, '');
const lines = csvText.trim().split(/\r?\n/);
const headers = lines[0].split(',');
const rows = lines.slice(1).map(line => {
  const parts = line.split(',');
  const obj = {};
  headers.forEach((h, i) => { obj[h.trim()] = parts[i].trim(); });
  return {
    run: obj.run_label,
    batch: obj.batch_label,
    peakEpoch: Number(obj.peak_epoch),
    peak: Number(obj.peak_map),
    e60: Number(obj.e60_map),
    delta: Number(obj.delta_pp),
  };
});

if (rows.length !== 12) throw new Error(`Expected 12 rows, got ${rows.length}`);
for (const r of rows) {
  if (Math.abs((r.e60 - r.peak) - r.delta) > 1e-6) {
    throw new Error(`Delta mismatch on ${r.run}`);
  }
}

const tagMap = {
  'Dec-1': '（主表 A）',
  'Dec-6': '（主表 B）',
  'Dec-7': '（主表 C）',
};

const W = 820;
const H = 472;

// Pure white borderless IDEA-style statistical dumbbell plot
const plotL = 150;
const plotR = 636;
const plotT = 70;
const plotB = 408;
const xMin = 76.2;
const xMax = 81.2;
const xPos = v => plotL + ((v - xMin) / (xMax - xMin)) * (plotR - plotL);

const yStep = 24.0;
const batchGap = 18;
const yPos = idx => plotT + 18 + idx * yStep + (idx >= 3 ? batchGap : 0);

const batch1Mean60 = rows.slice(0, 3).reduce((s, r) => s + r.e60, 0) / 3; // 79.70
const batch2Mean60 = rows.slice(3).reduce((s, r) => s + r.e60, 0) / 9;    // 78.7333
const yDiv = (yPos(2) + yPos(3)) / 2;
const ticks = [77, 78, 79, 80, 81];

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect x="0" y="0" width="${W}" height="${H}" fill="${IC.bg}"/>

  <!-- Top Legend (clean, de-AI, IDEA color triad) -->
  <g>
    <circle cx="176" cy="28" r="5" fill="${IC.nirStroke}"/>
    <text x="188" y="32.5" font-family="${FONT_ZH}" font-size="11.8" font-weight="600" fill="${IC.ink}">最佳验证轮 mAP</text>

    <rect x="322" y="23" width="10" height="10" rx="1.2" fill="#FFFFFF" stroke="${IC.amberStroke}" stroke-width="1.9"/>
    <text x="340" y="32.5" font-family="${FONT_ZH}" font-size="11.8" font-weight="600" fill="${IC.ink}">固定第 60 轮 mAP</text>

    <line x1="484" y1="28" x2="510" y2="28" stroke="${IC.amberStroke}" stroke-width="1.45" stroke-dasharray="4,2.5"/>
    <text x="518" y="32.5" font-family="${FONT_ZH}" font-size="11.4" fill="${IC.subInk}">批内第 60 轮均值</text>
  </g>

  <!-- Right-side tabular headers -->
  <text x="668" y="59" text-anchor="middle" font-family="${FONT_ZH}" font-size="10.8" font-weight="700" fill="${IC.subInk}">峰值轮</text>
  <text x="706" y="59" font-family="${FONT_ZH}" font-size="10.8" font-weight="700" fill="${IC.subInk}">末轮差值 (pp)</text>

  <!-- Subtle vertical gridlines & x-axis ticks -->
  ${ticks.map(t => {
    const x = xPos(t);
    return `
      <line x1="${x.toFixed(1)}" y1="${plotT}" x2="${x.toFixed(1)}" y2="${plotB}" stroke="#ECEFF3" stroke-width="1"/>
      <line x1="${x.toFixed(1)}" y1="${plotB}" x2="${x.toFixed(1)}" y2="${plotB + 5}" stroke="${IC.ink}" stroke-width="1.05"/>
      <text x="${x.toFixed(1)}" y="${plotB + 20}" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.4" fill="${IC.ink}">${t}</text>
    `;
  }).join('\n')}

  <!-- Batch E60 Mean Reference Vertical Lines -->
  <line x1="${xPos(batch1Mean60).toFixed(1)}" y1="${plotT + 4}" x2="${xPos(batch1Mean60).toFixed(1)}" y2="${(yDiv - 6).toFixed(1)}" stroke="${IC.amberStroke}" stroke-width="1.35" stroke-dasharray="4,2.5" opacity="0.88"/>
  <text x="${(xPos(batch1Mean60) - 5).toFixed(1)}" y="${plotT - 5}" text-anchor="end" font-family="${FONT_ZH}" font-size="10" font-weight="600" fill="${IC.amberInk}">均值 ${batch1Mean60.toFixed(2)}%</text>

  <line x1="${xPos(batch2Mean60).toFixed(1)}" y1="${(yDiv + 6).toFixed(1)}" x2="${xPos(batch2Mean60).toFixed(1)}" y2="${plotB - 4}" stroke="${IC.amberStroke}" stroke-width="1.35" stroke-dasharray="4,2.5" opacity="0.88"/>
  <text x="${(xPos(batch2Mean60) + 5).toFixed(1)}" y="${(yDiv + 16).toFixed(1)}" text-anchor="start" font-family="${FONT_ZH}" font-size="10" font-weight="600" fill="${IC.amberInk}">均值 ${batch2Mean60.toFixed(2)}%</text>

  <!-- Clean Batch Separator -->
  <line x1="${plotL}" y1="${yDiv.toFixed(1)}" x2="804" y2="${yDiv.toFixed(1)}" stroke="#D1D5DB" stroke-width="0.95" stroke-dasharray="3,2.5"/>

  <!-- Left Batch Group Pills in IDEA Soft Green & Soft Blue -->
  ${box(14, yPos(0) - 10, 56, yPos(2) - yPos(0) + 20, { fill: IC.rgbFill, stroke: IC.rgbStroke, sw: 1.0, rx: 5 })}
  <text x="42" y="${((yPos(0) + yPos(2)) / 2 - 3).toFixed(1)}" text-anchor="middle" font-family="${FONT_ZH}" font-size="10.6" font-weight="700" fill="${IC.rgbInk}">第一批</text>
  <text x="42" y="${((yPos(0) + yPos(2)) / 2 + 12).toFixed(1)}" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.4" fill="${IC.rgbInk}">(n = 3)</text>

  ${box(14, yPos(3) - 10, 56, yPos(11) - yPos(3) + 20, { fill: IC.nirFill, stroke: IC.nirStroke, sw: 1.0, rx: 5 })}
  <text x="42" y="${((yPos(3) + yPos(11)) / 2 - 3).toFixed(1)}" text-anchor="middle" font-family="${FONT_ZH}" font-size="10.6" font-weight="700" fill="${IC.nirInk}">第二批</text>
  <text x="42" y="${((yPos(3) + yPos(11)) / 2 + 12).toFixed(1)}" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.4" fill="${IC.nirInk}">(n = 9)</text>

  <!-- 12 Dumbbell Rows -->
  ${rows.map((r, i) => {
    const y = yPos(i);
    const xP = xPos(r.peak);
    const xE = xPos(r.e60);
    const isMaxDrop = r.run === 'Dec-5';
    const isZero = r.delta === 0;
    const lineColor = isMaxDrop ? IC.tirStroke : '#94A3B8';
    const lineW = isMaxDrop ? 2.2 : 1.65;
    const tag = tagMap[r.run] || '';
    const deltaStr = isZero ? '0.0' : r.delta.toFixed(1);
    const rowHighlight = isMaxDrop
      ? `<rect x="${plotL + 1}" y="${(y - 10.5).toFixed(1)}" width="${803 - plotL}" height="21" rx="2" fill="${IC.tirFill}" opacity="0.65"/>`
      : '';
    return `
      ${rowHighlight}
      <text x="${plotL - 10}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-family="${FONT_ZH}" font-size="11.2" font-weight="${tag || isMaxDrop ? '700' : '400'}" fill="${isMaxDrop ? IC.tirInk : IC.ink}">${r.run}</text>
      <line x1="${xE.toFixed(1)}" y1="${y.toFixed(1)}" x2="${xP.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${lineColor}" stroke-width="${lineW}"/>
      <rect x="${(xE - 4.8).toFixed(1)}" y="${(y - 4.8).toFixed(1)}" width="9.6" height="9.6" rx="1.2" fill="#FFFFFF" stroke="${isMaxDrop ? IC.tirStroke : IC.amberStroke}" stroke-width="1.85"/>
      <circle cx="${xP.toFixed(1)}" cy="${y.toFixed(1)}" r="4.6" fill="${IC.nirStroke}" stroke="#FFFFFF" stroke-width="1.0"/>
      <text x="668" y="${(y + 4).toFixed(1)}" text-anchor="middle" font-family="${FONT_MONO}" font-size="10.5" fill="${IC.subInk}">E${r.peakEpoch}</text>
      <text x="706" y="${(y + 4).toFixed(1)}" font-family="${FONT_ZH}" font-size="10.4" font-weight="${isMaxDrop || tag ? '700' : '400'}" fill="${isMaxDrop ? IC.tirInk : (isZero ? IC.rgbInk : IC.ink)}">${deltaStr}${isMaxDrop ? '（最大回落）' : tag}</text>
    `;
  }).join('\n')}

  <!-- Clean L-frame axes -->
  <line x1="${plotL}" y1="${plotT}" x2="${plotL}" y2="${plotB}" stroke="${IC.ink}" stroke-width="1.15"/>
  <line x1="${plotL}" y1="${plotB}" x2="${plotR}" y2="${plotB}" stroke="${IC.ink}" stroke-width="1.15"/>

  <!-- X-axis Title & Statistical Summary -->
  <text x="${((plotL + plotR) / 2).toFixed(1)}" y="${plotB + 46}" text-anchor="middle" font-family="${FONT_ZH}" font-size="12.2" font-weight="700" fill="${IC.ink}">RGBNT201 验证集 mAP（%）</text>
  <text x="804" y="${plotB + 46}" text-anchor="end" font-family="${FONT_ZH}" font-size="9.8" fill="${IC.mutedInk}">12 次同种子 (seed=42) 均值差 −0.55 pp，中位差 −0.30 pp</text>
</svg>
`;

writeIdeaSvgAndHtml('fig3_2_replay_idea', svg, W, H);
console.log('Built IDEA-style Fig 3-2 (verified CSV).');
