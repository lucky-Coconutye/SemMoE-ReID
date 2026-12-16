import {
  IC, FONT_ZH, FONT_MONO, ideaCropUri,
  box, writeIdeaSvgAndHtml
} from './design_tokens_idea.mjs';

// Symmetric 3-column pure-white borderless IDEA-style annotated UI plates:
// Left callout (1) -> Center lossless UI screenshot (1000x982) -> Right callouts (2 & 3)
// Zero crossing lines, zero occluded UI pixels, zero emojis!

function buildUiFigure({ stem, cropFile, title, c1Sub1, c1Sub2, c2Title, c2Sub1, c2Sub2, c3Title, c3Sub1, c3Sub2, c3Color, c3YTarget, footer }) {
  const imgUri = ideaCropUri(cropFile);
  const W = 980;
  const H = 568;

  // Center screenshot box (1000x982 -> 504x495, exact aspect preserved)
  const imgX = 238;
  const imgY = 42;
  const imgW = 504;
  const imgH = 495;

  // Callout 1 (Left, RGB Green) -> points straight right into left "目标图片" panel
  const c1X = 12, c1Y = 148, c1W = 202, c1H = 104;
  const c1LineY = 200;

  // Callout 2 (Right-top, NIR Blue) -> points straight left into Rank/Model switcher (y ~ 132)
  const c2X = 766, c2Y = 82, c2W = 202, c2H = 104;
  const c2LineY = 134;

  // Callout 3 (Right-bottom, Amber or TIR Red) -> points straight left into Result / 404 area
  const c3X = 766, c3Y = 238, c3W = 202, c3H = 114;
  const c3LineY = c3YTarget;

  const c3Palette = c3Color === 'red'
    ? { fill: IC.tirFill, stroke: IC.tirStroke, ink: IC.tirInk }
    : { fill: IC.amberFill, stroke: IC.amberStroke, ink: IC.amberInk };

  const badge = (cx, cy, num, fill, stroke, ink) => `
    <circle cx="${cx}" cy="${cy}" r="10.5" fill="${fill}" stroke="${stroke}" stroke-width="1.35"/>
    <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-family="${FONT_MONO}" font-size="11.2" font-weight="700" fill="${ink}">${num}</text>
  `;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect x="0" y="0" width="${W}" height="${H}" fill="${IC.bg}"/>

  <!-- Crisp Header -->
  <text x="12" y="23" font-family="${FONT_ZH}" font-size="12.8" font-weight="700" fill="${IC.ink}">${title}</text>
  <text x="968" y="23" text-anchor="end" font-family="${FONT_ZH}" font-size="9.8" fill="${IC.mutedInk}">截取右侧有效交互双栏（原始界面像素无修改）</text>
  <line x1="12" y1="32" x2="968" y2="32" stroke="#E5E7EB" stroke-width="1"/>

  <!-- Lossless UI Screenshot with subtle hairline border -->
  <image x="${imgX}" y="${imgY}" width="${imgW}" height="${imgH}" preserveAspectRatio="xMidYMid meet" href="${imgUri}"/>
  <rect x="${imgX}" y="${imgY}" width="${imgW}" height="${imgH}" rx="4" fill="none" stroke="#CBD5E1" stroke-width="1.05"/>

  <!-- Callout 1: Left (RGB Green) -->
  ${box(c1X, c1Y, c1W, c1H, { fill: '#FFFFFF', stroke: IC.rgbStroke, sw: 1.25, rx: 6 })}
  <rect x="${c1X + 1}" y="${c1Y + 1}" width="${c1W - 2}" height="28" rx="5" fill="${IC.rgbFill}"/>
  ${badge(c1X + 18, c1Y + 15, '1', '#FFFFFF', IC.rgbStroke, IC.rgbInk)}
  <text x="${c1X + 35}" y="${c1Y + 19.5}" font-family="${FONT_ZH}" font-size="11.2" font-weight="700" fill="${IC.rgbInk}">帧级三谱目标区</text>
  <text x="${c1X + 12}" y="${c1Y + 51}" font-family="${FONT_ZH}" font-size="10.2" fill="${IC.ink}">${c1Sub1}</text>
  <text x="${c1X + 12}" y="${c1Y + 71}" font-family="${FONT_ZH}" font-size="9.8" fill="${IC.subInk}">${c1Sub2}</text>
  <text x="${c1X + 12}" y="${c1Y + 91}" font-family="${FONT_MONO}" font-size="9.2" fill="${IC.mutedInk}">GET /targets/000258/{m}</text>
  <!-- Straight horizontal leader line -> left UI panel -->
  <line x1="${c1X + c1W}" y1="${c1LineY}" x2="${imgX + 12}" y2="${c1LineY}" stroke="${IC.rgbStroke}" stroke-width="1.4"/>
  <circle cx="${imgX + 12}" cy="${c1LineY}" r="3.4" fill="${IC.rgbStroke}"/>

  <!-- Callout 2: Right-Top (NIR Blue) -->
  ${box(c2X, c2Y, c2W, c2H, { fill: '#FFFFFF', stroke: IC.nirStroke, sw: 1.25, rx: 6 })}
  <rect x="${c2X + 1}" y="${c2Y + 1}" width="${c2W - 2}" height="28" rx="5" fill="${IC.nirFill}"/>
  ${badge(c2X + 18, c2Y + 15, '2', '#FFFFFF', IC.nirStroke, IC.nirInk)}
  <text x="${c2X + 35}" y="${c2Y + 19.5}" font-family="${FONT_ZH}" font-size="11.2" font-weight="700" fill="${IC.nirInk}">${c2Title}</text>
  <text x="${c2X + 12}" y="${c2Y + 51}" font-family="${FONT_ZH}" font-size="10.2" fill="${IC.ink}">${c2Sub1}</text>
  <text x="${c2X + 12}" y="${c2Y + 71}" font-family="${FONT_ZH}" font-size="9.8" fill="${IC.subInk}">${c2Sub2}</text>
  <text x="${c2X + 12}" y="${c2Y + 91}" font-family="${FONT_MONO}" font-size="9.2" fill="${IC.mutedInk}">Vite :5173 → API :8001</text>
  <!-- Straight horizontal leader line -> right-top selector -->
  <line x1="${c2X}" y1="${c2LineY}" x2="${imgX + imgW - 14}" y2="${c2LineY}" stroke="${IC.nirStroke}" stroke-width="1.4"/>
  <circle cx="${imgX + imgW - 14}" cy="${c2LineY}" r="3.4" fill="${IC.nirStroke}"/>

  <!-- Callout 3: Right-Bottom (Amber or TIR Red) -->
  ${box(c3X, c3Y, c3W, c3H, { fill: '#FFFFFF', stroke: c3Palette.stroke, sw: 1.25, rx: 6 })}
  <rect x="${c3X + 1}" y="${c3Y + 1}" width="${c3W - 2}" height="28" rx="5" fill="${c3Palette.fill}"/>
  ${badge(c3X + 18, c3Y + 15, '3', '#FFFFFF', c3Palette.stroke, c3Palette.ink)}
  <text x="${c3X + 35}" y="${c3Y + 19.5}" font-family="${FONT_ZH}" font-size="11.2" font-weight="700" fill="${c3Palette.ink}">${c3Title}</text>
  <text x="${c3X + 12}" y="${c3Y + 51}" font-family="${FONT_ZH}" font-size="10.2" fill="${IC.ink}">${c3Sub1}</text>
  <text x="${c3X + 12}" y="${c3Y + 71}" font-family="${FONT_ZH}" font-size="9.8" fill="${IC.subInk}">${c3Sub2}</text>
  <text x="${c3X + 12}" y="${c3Y + 98}" font-family="${FONT_ZH}" font-size="9.4" font-weight="600" fill="${c3Palette.ink}">${c3Color === 'red' ? '状态：HTTP 404（空白占位）' : '状态：HTTP 200（归档一致）'}</text>
  <!-- Straight horizontal leader line -> result panel -->
  <line x1="${c3X}" y1="${c3LineY}" x2="${imgX + imgW - 8}" y2="${c3LineY}" stroke="${c3Palette.stroke}" stroke-width="1.4"/>
  <circle cx="${imgX + imgW - 8}" cy="${c3LineY}" r="3.4" fill="${c3Palette.stroke}"/>

  <!-- Clean Footnote -->
  <text x="12" y="${H - 11}" font-family="${FONT_ZH}" font-size="9.5" fill="${IC.mutedInk}">${footer}</text>
</svg>
`;
  writeIdeaSvgAndHtml(stem, svg, W, H);
}

// Fig 5-3a: Rank-5 Optimized
buildUiFigure({
  stem: 'fig5_3a_rank5_idea',
  cropFile: 'ui_rank5_active.png',
  title: '可视化检索系统界面实景：代表性样本 ID 000258（Rank-5，优化分支）',
  c1Sub1: '随机抽样加载 ID 000258',
  c1Sub2: '独立展示 RGB / NIR / TIR 帧',
  c2Title: '档位与分支切换',
  c2Sub1: '当前选中：Rank-5 / 优化效果',
  c2Sub2: '点击检索按组合路由拉取归档',
  c3Title: 'Top-5 归档排序图',
  c3Sub1: '展示身份级三谱 Top-5 结果',
  c3Sub2: '支持与基线分支结果横向对照',
  c3Color: 'amber',
  c3YTarget: 280,
  footer: '注：左栏为帧级三谱目标输入，右栏为身份级离线归档排序图；系统在默认 Vite 开发代理入口下实测采集。',
});

// Fig 5-3b: Rank-1 Baseline
buildUiFigure({
  stem: 'fig5_3b_rank1_idea',
  cropFile: 'ui_rank1_active.png',
  title: '可视化检索系统界面实景：代表性样本 ID 000258（Rank-1，基线分支）',
  c1Sub1: '保留当前目标 ID 000258',
  c1Sub2: '三谱目标帧与状态栏同步显示',
  c2Title: '档位与分支切换',
  c2Sub1: '当前选中：Rank-1 / Baseline 效果',
  c2Sub2: '无需重载目标即可切换对照条件',
  c3Title: 'Top-1 归档排序图',
  c3Sub1: '三行并列展示 RGB / NIR / TIR',
  c3Sub2: '经代理与直连校验 SHA-256 一致',
  c3Color: 'amber',
  c3YTarget: 295,
  footer: '注：切换至 Rank-1 基线分支后右侧即时加载对应归档图；当前归档库 Top-1 共 60 张（基线/优化各 30 张）。',
});

// Appendix C-1: Rank-10 Missing (HTTP 404)
buildUiFigure({
  stem: 'appC_1_missing_idea',
  cropFile: 'ui_rank10_missing_active.png',
  title: '可视化检索系统缺失档位容错实景：ID 000258 切换至 Rank-10（HTTP 404）',
  c1Sub1: '左侧目标 ID 000258 保持不变',
  c1Sub2: '三谱原图与底部状态区完好保留',
  c2Title: '切换至缺失档位',
  c2Sub1: '选中：Rank-10 / Baseline 效果',
  c2Sub2: '当前归档库中 Top-10 数量为 0',
  c3Title: '404 容错空白占位',
  c3Sub1: '后端返回 404，结果区空白占位',
  c3Sub2: '页面无崩溃，切回 Top-1/5 即恢复',
  c3Color: 'red',
  c3YTarget: 268,
  footer: '注：该界面验证了归档缺失边界下的前端容错行为，仅局部结果区呈空白占位，不影响左侧样本区与其余有效档位。',
});

console.log('Built IDEA-style Fig 5-3a, 5-3b, and App C-1.');
