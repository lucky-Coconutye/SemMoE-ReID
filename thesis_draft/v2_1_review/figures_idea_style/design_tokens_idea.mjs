import fs from 'node:fs';
import path from 'node:path';

export const IDEA_DIR = 'e:/SemMoE-ReID-Reports/thesis_draft/v2_1_review/figures_idea_style';
export const IDEA_CROPS = path.join(IDEA_DIR, 'crops');
export const ORIG_FIG_DIR = 'e:/SemMoE-ReID-Reports/thesis_draft/v2_1_review/figures';

// Authentic IDEA (CVPR 2025) + MambaPro (AAAI 2025) Color Grammar
export const IC = {
  bg: '#FFFFFF',
  ink: '#111827',
  subInk: '#374151',
  mutedInk: '#6B7280',
  frameDash: '#374151',

  // Three Modality Color Triads (Direct from IDEA CVPR 2025 & MambaPro AAAI 2025)
  rgbFill: '#E2F0D9',
  rgbStroke: '#548235',
  rgbToken: '#C5E0B4',
  rgbInk: '#274E13',

  nirFill: '#DAE3F3',
  nirStroke: '#3B6CB7',
  nirToken: '#B4C7E7',
  nirInk: '#1F3C73',

  tirFill: '#F8DFDD',
  tirStroke: '#C0504D',
  tirToken: '#F2C1BD',
  tirInk: '#78221F',

  // Trainable / Innovation Module (MambaPro soft coral-pink dashed box + IDEA warm amber)
  trainFill: '#FDECEC',
  trainStroke: '#C85A5A',
  trainInk: '#7F1D1D',

  amberFill: '#FFF4DC',
  amberStroke: '#C48B28',
  amberInk: '#784E0A',

  // Frozen / Neutral Module
  frozenFill: '#F5F7FA',
  frozenStroke: '#64748B',
  neutralFill: '#F9FAFB',
  neutralStroke: '#9CA3AF',

  // Operator Circle Badges
  opConcatFill: '#FDE68A',
  opConcatStroke: '#B45309',
  opAvgFill: '#FEF08A',
  opAvgStroke: '#A16207',
  opGrayFill: '#E5E7EB',
  opGrayStroke: '#4B5563',

  // Loss Capsule
  lossFill: '#F9D6D5',
  lossStroke: '#B84A4A',
  lossInk: '#7F1D1D',
};

export const FONT_ZH = "'Microsoft YaHei', 'Noto Sans CJK SC', sans-serif";
export const FONT_SERIF = "'Times New Roman', 'Cambria Math', Georgia, serif";
export const FONT_MONO = "'Consolas', 'Courier New', monospace";

export function imgDataUri(absPath, mime = 'image/png') {
  return `data:${mime};base64,${fs.readFileSync(absPath).toString('base64')}`;
}

export function ideaCropUri(name) {
  return imgDataUri(path.join(IDEA_CROPS, name), 'image/png');
}

export function box(x, y, w, h, { fill = '#FFFFFF', stroke = IC.ink, sw = 1.35, rx = 7, dash = '' } = {}) {
  const d = dash ? ` stroke-dasharray="${dash}"` : '';
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" ry="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${d}/>`;
}

export function ideaMarkers() {
  return `
    <marker id="arr-blk" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.2" markerHeight="6.2" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="${IC.ink}"/>
    </marker>
    <marker id="arr-rgb" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.2" markerHeight="6.2" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="${IC.rgbStroke}"/>
    </marker>
    <marker id="arr-nir" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.2" markerHeight="6.2" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="${IC.nirStroke}"/>
    </marker>
    <marker id="arr-tir" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.2" markerHeight="6.2" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="${IC.tirStroke}"/>
    </marker>
    <marker id="arr-trn" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.2" markerHeight="6.2" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="${IC.trainStroke}"/>
    </marker>
    <marker id="arr-amb" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.2" markerHeight="6.2" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="${IC.amberStroke}"/>
    </marker>
  `;
}

// Authentic IDEA/MambaPro Ice-Blue Snowflake Icon (Frozen)
export function iconSnowflake(cx, cy, r = 6.8) {
  const parts = [];
  for (let a = 0; a < 360; a += 60) {
    const rad = (a * Math.PI) / 180;
    const x2 = cx + Math.cos(rad) * r;
    const y2 = cy + Math.sin(rad) * r;
    parts.push(`<line x1="${cx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#2563EB" stroke-width="1.35" stroke-linecap="round"/>`);
    const bx = cx + Math.cos(rad) * (r * 0.62);
    const by = cy + Math.sin(rad) * (r * 0.62);
    for (const d of [-42, 42]) {
      const brad = ((a + d) * Math.PI) / 180;
      parts.push(`<line x1="${bx.toFixed(1)}" y1="${by.toFixed(1)}" x2="${(bx + Math.cos(brad) * r * 0.36).toFixed(1)}" y2="${(by + Math.sin(brad) * r * 0.36).toFixed(1)}" stroke="#2563EB" stroke-width="1.05" stroke-linecap="round"/>`);
    }
  }
  parts.push(`<circle cx="${cx}" cy="${cy}" r="1.4" fill="#FFFFFF" stroke="#2563EB" stroke-width="0.9"/>`);
  return parts.join('');
}

// Authentic IDEA/MambaPro Warm Flame Icon (Trainable)
export function iconFlame(cx, cy, s = 1.0) {
  return `
    <g transform="translate(${cx}, ${cy}) scale(${s})">
      <path d="M 0 -8.5 C 2.2 -5.5, 5.5 -2.5, 5.5 2 C 5.5 5.4, 3.1 7.8, 0 7.8 C -3.1 7.8, -5.5 5.4, -5.5 2 C -5.5 -0.8, -3.6 -3.5, -2.5 -4.8 C -2.6 -2.6, -1.6 -1.5, -0.8 -1.8 C -1.5 -4.2, -1 -6.8, 0 -8.5 Z"
            fill="#EA580C" stroke="#9A3412" stroke-width="0.6"/>
      <path d="M 0 -2.2 C 1.4 -0.4, 2.7 1.1, 2.7 3.1 C 2.7 4.9, 1.5 6.2, 0 6.2 C -1.5 6.2, -2.7 4.9, -2.7 3.1 C -2.7 1.3, -1.3 -0.5, 0 -2.2 Z"
            fill="#FACC15"/>
    </g>
  `;
}

// Vertical Token Column ([*] CLS + N small patch squares) — MambaPro/IDEA signature!
export function tokenColumn(x, y, fill, stroke, { count = 5, cell = 13, gap = 2.5, hasCls = true } = {}) {
  const parts = [];
  const totalH = count * cell + (count - 1) * gap + 6;
  parts.push(`<rect x="${x - 3}" y="${y - 3}" width="${cell + 6}" height="${totalH}" rx="4" fill="#FFFFFF" stroke="${stroke}" stroke-width="1.15" opacity="0.95"/>`);
  for (let i = 0; i < count; i++) {
    const yy = y + i * (cell + gap);
    const isCls = hasCls && i === 0;
    parts.push(`<rect x="${x}" y="${yy}" width="${cell}" height="${cell}" rx="2" fill="${isCls ? '#FFFFFF' : fill}" stroke="${stroke}" stroke-width="${isCls ? 1.35 : 0.95}"/>`);
    if (isCls) {
      parts.push(`<text x="${x + cell / 2}" y="${yy + cell - 1.2}" text-anchor="middle" font-family="${FONT_SERIF}" font-size="13.5" font-weight="700" fill="${IC.ink}">*</text>`);
    }
  }
  return parts.join('\n');
}

// Circled Operator Badge (C, A, +, x, R)
export function opCircle(cx, cy, label, { fill = '#FFFFFF', stroke = IC.ink, r = 10.5, fontSize = 12, bold = 700 } = {}) {
  return `
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.3"/>
    <text x="${cx}" y="${cy + fontSize * 0.35}" text-anchor="middle" font-family="${FONT_SERIF}" font-size="${fontSize}" font-weight="${bold}" fill="${IC.ink}">${label}</text>
  `;
}

// Wide Block Arrow (IDEA style filled colored arrow!)
export function blockArrowRight(x1, y, x2, fill, stroke, { h = 6, headW = 8, headH = 12 } = {}) {
  const bx = x2 - headW;
  const hh = h / 2;
  const hH = headH / 2;
  return `<polygon points="${x1},${y - hh} ${bx},${y - hh} ${bx},${y - hH} ${x2},${y} ${bx},${y + hH} ${bx},${y + hh} ${x1},${y + hh}" fill="${fill}" stroke="${stroke}" stroke-width="1.05" stroke-linejoin="round"/>`;
}

// Trapezoid Linear Layer (MambaPro PFA / Residual Prompt style!)
export function trapezoidH(x, y, w, hLeft, hRight, { fill = '#FFFFFF', stroke = IC.ink, sw = 1.15 } = {}) {
  const cy = y + Math.max(hLeft, hRight) / 2;
  const p = [
    `${x},${cy - hLeft / 2}`,
    `${x + w},${cy - hRight / 2}`,
    `${x + w},${cy + hRight / 2}`,
    `${x},${cy + hLeft / 2}`,
  ].join(' ');
  return `<polygon points="${p}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
}

export function writeIdeaSvgAndHtml(stem, svg, w, h) {
  fs.mkdirSync(IDEA_DIR, { recursive: true });
  const svgPath = path.join(IDEA_DIR, `${stem}.svg`);
  fs.writeFileSync(svgPath, svg, 'utf8');
  const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  @page { size: ${w}px ${h}px; margin: 0; }
  html, body { margin: 0; padding: 0; width: ${w}px; height: ${h}px; overflow: hidden; background: #fff; }
  svg { display: block; width: ${w}px; height: ${h}px; }
</style>
</head>
<body>${svg}</body>
</html>`;
  fs.writeFileSync(path.join(IDEA_DIR, `${stem}.html`), html, 'utf8');
}
