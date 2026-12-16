import {
  IC, FONT_ZH, FONT_MONO, ideaCropUri,
  box, writeIdeaSvgAndHtml
} from './design_tokens_idea.mjs';

// =====================================================================
// 1. Appendix B-1: MSVR310 Query 000002 (3/10 hits: Ranks 1, 4, 5)
// =====================================================================
{
  const stripW = 918;
  const scale = stripW / 2018;
  const rowH = Math.round(274 * scale); // 125 px
  const leftX = 68;
  const colCenter = k => leftX + (k * 188 + 69) * scale;
  const sepX = (colCenter(0) + colCenter(1)) / 2;

  const rgbB1 = ideaCropUri('appB1_rgb.png');
  const nirB1 = ideaCropUri('appB1_nir.png');
  const tirB1 = ideaCropUri('appB1_tir.png');

  const ids = ['000002','000002','000124','000065','000002','000002','000077','000057','000022','000047','000061'];
  const status = ['q','ok','err','err','ok','ok','err','err','err','err','err'];

  const W = 1000;
  const H = 504;
  const rowY = [66, 66 + rowH + 10, 66 + (rowH + 10) * 2];
  const mods = [
    { name: 'RGB', sub: '可见光', fill: IC.rgbFill, stroke: IC.rgbStroke, ink: IC.rgbInk },
    { name: 'NIR', sub: '近红外', fill: IC.nirFill, stroke: IC.nirStroke, ink: IC.nirInk },
    { name: 'TIR', sub: '热红外', fill: IC.tirFill, stroke: IC.tirStroke, ink: IC.tirInk },
  ];

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect x="0" y="0" width="${W}" height="${H}" fill="${IC.bg}"/>

  <text x="16" y="24" font-family="${FONT_ZH}" font-size="12.8" font-weight="700" fill="${IC.ink}">MSVR310 车辆检索案例（查询 ID：000002，Top-10 命中 3/10，第 1/4/5 位命中）</text>
  <g transform="translate(692, 12)">
    <rect x="0" y="2" width="11" height="11" rx="2" fill="none" stroke="#2563EB" stroke-width="2"/>
    <text x="16" y="11.5" font-family="${FONT_ZH}" font-size="10.4" fill="${IC.subInk}">查询样本</text>
    <rect x="78" y="2" width="11" height="11" rx="2" fill="none" stroke="#16A34A" stroke-width="2"/>
    <text x="94" y="11.5" font-family="${FONT_ZH}" font-size="10.4" fill="${IC.subInk}">同身份命中</text>
    <rect x="170" y="2" width="11" height="11" rx="2" fill="none" stroke="#DC2626" stroke-width="2"/>
    <text x="186" y="11.5" font-family="${FONT_ZH}" font-size="10.4" fill="${IC.subInk}">异身份错排</text>
  </g>
  <line x1="16" y1="33" x2="986" y2="33" stroke="#E5E7EB" stroke-width="1"/>

  ${ids.map((id, k) => {
    const cx = colCenter(k);
    const title = k === 0 ? '三谱查询' : `第 ${k} 位`;
    const color = status[k] === 'q' ? IC.nirInk : (status[k] === 'ok' ? IC.rgbInk : IC.tirInk);
    return `
      <text x="${cx.toFixed(1)}" y="49" text-anchor="middle" font-family="${FONT_ZH}" font-size="10.5" font-weight="700" fill="${color}">${title}</text>
      <text x="${cx.toFixed(1)}" y="61" text-anchor="middle" font-family="${FONT_MONO}" font-size="9.2" fill="${status[k] === 'err' ? IC.tirInk : IC.mutedInk}">${id}</text>
    `;
  }).join('\n')}

  ${[rgbB1, nirB1, tirB1].map((uri, r) => `
    ${box(16, rowY[r] + 35, 42, 54, { fill: mods[r].fill, stroke: mods[r].stroke, sw: 1.1, rx: 5 })}
    <text x="37" y="${rowY[r] + 58}" text-anchor="middle" font-family="${FONT_ZH}" font-size="11" font-weight="700" fill="${mods[r].ink}">${mods[r].name}</text>
    <text x="37" y="${rowY[r] + 75}" text-anchor="middle" font-family="${FONT_ZH}" font-size="9" fill="${mods[r].ink}">${mods[r].sub}</text>
    <image x="${leftX}" y="${rowY[r]}" width="${stripW}" height="${rowH}" preserveAspectRatio="none" href="${uri}"/>
  `).join('\n')}

  <line x1="${sepX.toFixed(1)}" y1="40" x2="${sepX.toFixed(1)}" y2="${rowY[2] + rowH}" stroke="#9CA3AF" stroke-width="1.1" stroke-dasharray="3,2.5"/>

  <text x="16" y="${H - 14}" font-family="${FONT_ZH}" font-size="9.5" fill="${IC.mutedInk}">注：该归档排序图按常规相机过滤脚本导出（未改动图像像素），用于定性观察困难错排；与表 4-2 按场景过滤口径的定量评估区分解读。</text>
</svg>
`;
  writeIdeaSvgAndHtml('appB_1_msvr310_idea', svg, W, H);
}

// =====================================================================
// 2. Appendix B-2: t-SNE 2x2 Multi-Scale Feature Distribution Plate
//    Pixel-exact zoom boxes verified on tsne_global_clean (3306x2612):
//      A: x=2..1582,    y=117..1467  (1580x1350)
//      B: x=1330..3306, y=74..1474   (1976x1400)
//      C: x=644..2644,  y=1072..2610 (2000x1538)
// =====================================================================
{
  const gUri = ideaCropUri('tsne_global_clean.png');
  const aUri = ideaCropUri('tsne_local_a_clean.png');
  const bUri = ideaCropUri('tsne_local_b_clean.png');
  const cUri = ideaCropUri('tsne_local_c_clean.png');

  const W = 980;
  const H = 774;

  // 2x2 grid geometry (clean, equal frame sizes: 446 x 316)
  const fW = 446;
  const fH = 316;
  const col1X = 36;
  const col2X = 516;
  const row1Y = 66;
  const row2Y = 426;

  // Panel (a) exact image placement inside (col1X, row1Y, fW, fH) with aspect 3306/2612 = 1.2657
  // Fit by height or width: fW/fH = 446/316 = 1.411 > 1.2657 -> fit by height!
  const gScale = fH / 2612;
  const gDrawW = 3306 * gScale; // 399.96 px
  const gDrawX = col1X + (fW - gDrawW) / 2; // centered inside panel (a) frame
  const gDrawY = row1Y;

  const mapG = (x, y, w, h) => ({
    x: gDrawX + x * gScale,
    y: gDrawY + y * gScale,
    w: w * gScale,
    h: h * gScale,
  });

  const boxA = mapG(2, 117, 1580, 1350);
  const boxB = mapG(1330, 74, 1976, 1400);
  const boxC = mapG(644, 1072, 2000, 1538);
  // Cover only the old English '30 classes' matplotlib box (x=44..288, y=30..100 in tsne_global_clean)
  const oldPill = mapG(38, 24, 260, 82);

  const panelHeader = (x, y, tag, tagFill, tagStroke, tagInk, title) => `
    ${box(x, y - 24, 24, 18, { fill: tagFill, stroke: tagStroke, sw: 1.0, rx: 4 })}
    <text x="${x + 12}" y="${y - 11.2}" text-anchor="middle" font-family="${FONT_MONO}" font-size="10.2" font-weight="700" fill="${tagInk}">${tag}</text>
    <text x="${x + 31}" y="${y - 11}" font-family="${FONT_ZH}" font-size="11.4" font-weight="700" fill="${IC.ink}">${title}</text>
  `;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect x="0" y="0" width="${W}" height="${H}" fill="${IC.bg}"/>

  <!-- Top Header -->
  <text x="16" y="23" font-family="${FONT_ZH}" font-size="12.8" font-weight="700" fill="${IC.ink}">RGBNT201 验证特征 t-SNE 分布可视化（30 个行人身份，perplexity = 40，lr = 400）</text>
  <text x="964" y="23" text-anchor="end" font-family="${FONT_ZH}" font-size="9.8" fill="${IC.mutedInk}">不同颜色代表不同行人身份（保留原始散点像素）</text>
  <line x1="16" y1="32" x2="964" y2="32" stroke="#E5E7EB" stroke-width="1"/>

  <!-- Panel (a): Global Distribution -->
  ${panelHeader(col1X, row1Y, '(a)', IC.neutralFill, IC.frozenStroke, IC.ink, '全局特征分布（含局部放大框 A / B / C）')}
  <rect x="${col1X}" y="${row1Y}" width="${fW}" height="${fH}" fill="#FFFFFF" stroke="${IC.ink}" stroke-width="1.05"/>
  <image x="${gDrawX.toFixed(1)}" y="${gDrawY.toFixed(1)}" width="${gDrawW.toFixed(1)}" height="${fH}" preserveAspectRatio="none" href="${gUri}"/>

  <!-- Clean white cover over old English '30 classes' matplotlib pill (no redundant corner pill overlapping zoom box A) -->
  <rect x="${(oldPill.x - 2).toFixed(1)}" y="${(oldPill.y - 2).toFixed(1)}" width="${(oldPill.w + 38).toFixed(1)}" height="${(oldPill.h + 10).toFixed(1)}" fill="#FFFFFF"/>

  <!-- Pixel-exact Zoom Boxes A, B, C on Panel (a) -->
  <rect x="${boxA.x.toFixed(1)}" y="${boxA.y.toFixed(1)}" width="${boxA.w.toFixed(1)}" height="${boxA.h.toFixed(1)}" fill="none" stroke="${IC.rgbStroke}" stroke-width="1.3" stroke-dasharray="4,2.5"/>
  <rect x="${(boxA.x + 2).toFixed(1)}" y="${(boxA.y + 2).toFixed(1)}" width="16" height="15" rx="2" fill="${IC.rgbFill}" stroke="${IC.rgbStroke}" stroke-width="0.9"/>
  <text x="${(boxA.x + 10).toFixed(1)}" y="${(boxA.y + 13).toFixed(1)}" text-anchor="middle" font-family="${FONT_MONO}" font-size="9.8" font-weight="700" fill="${IC.rgbInk}">A</text>

  <rect x="${boxB.x.toFixed(1)}" y="${boxB.y.toFixed(1)}" width="${boxB.w.toFixed(1)}" height="${boxB.h.toFixed(1)}" fill="none" stroke="${IC.nirStroke}" stroke-width="1.3" stroke-dasharray="4,2.5"/>
  <rect x="${(boxB.x + boxB.w - 18).toFixed(1)}" y="${(boxB.y + 2).toFixed(1)}" width="16" height="15" rx="2" fill="${IC.nirFill}" stroke="${IC.nirStroke}" stroke-width="0.9"/>
  <text x="${(boxB.x + boxB.w - 10).toFixed(1)}" y="${(boxB.y + 13).toFixed(1)}" text-anchor="middle" font-family="${FONT_MONO}" font-size="9.8" font-weight="700" fill="${IC.nirInk}">B</text>

  <rect x="${boxC.x.toFixed(1)}" y="${boxC.y.toFixed(1)}" width="${boxC.w.toFixed(1)}" height="${boxC.h.toFixed(1)}" fill="none" stroke="${IC.tirStroke}" stroke-width="1.3" stroke-dasharray="4,2.5"/>
  <rect x="${(boxC.x + boxC.w - 18).toFixed(1)}" y="${(boxC.y + boxC.h - 17).toFixed(1)}" width="16" height="15" rx="2" fill="${IC.tirFill}" stroke="${IC.tirStroke}" stroke-width="0.9"/>
  <text x="${(boxC.x + boxC.w - 10).toFixed(1)}" y="${(boxC.y + boxC.h - 6).toFixed(1)}" text-anchor="middle" font-family="${FONT_MONO}" font-size="9.8" font-weight="700" fill="${IC.tirInk}">C</text>

  <!-- Panel (a) Chinese Axis Labels -->
  <text x="${col1X + fW / 2}" y="${row1Y + fH + 15}" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.6" fill="${IC.subInk}">t-SNE 维度 1</text>
  <text x="${col1X - 14}" y="${row1Y + fH / 2}" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.6" fill="${IC.subInk}" transform="rotate(-90, ${col1X - 14}, ${row1Y + fH / 2})">t-SNE 维度 2</text>

  <!-- Panel (b): Local Region A (RGB Green accent) -->
  ${panelHeader(col2X, row1Y, '(b)', IC.rgbFill, IC.rgbStroke, IC.rgbInk, '局部放大区域 A：不同身份类间分离清晰')}
  <rect x="${col2X}" y="${row1Y}" width="${fW}" height="${fH}" fill="#FFFFFF" stroke="${IC.rgbStroke}" stroke-width="1.15"/>
  <image x="${col2X + 4}" y="${row1Y + 4}" width="${fW - 8}" height="${fH - 8}" preserveAspectRatio="xMidYMid meet" href="${aUri}"/>

  <!-- Panel (c): Local Region B (NIR Blue accent) -->
  ${panelHeader(col1X, row2Y, '(c)', IC.nirFill, IC.nirStroke, IC.nirInk, '局部放大区域 B：类内样本紧密聚簇')}
  <rect x="${col1X}" y="${row2Y}" width="${fW}" height="${fH}" fill="#FFFFFF" stroke="${IC.nirStroke}" stroke-width="1.15"/>
  <image x="${col1X + 4}" y="${row2Y + 4}" width="${fW - 8}" height="${fH - 8}" preserveAspectRatio="xMidYMid meet" href="${bUri}"/>

  <!-- Panel (d): Local Region C (TIR Red accent) -->
  ${panelHeader(col2X, row2Y, '(d)', IC.tirFill, IC.tirStroke, IC.tirInk, '局部放大区域 C：跨视角/光照下的同类多簇')}
  <rect x="${col2X}" y="${row2Y}" width="${fW}" height="${fH}" fill="#FFFFFF" stroke="${IC.tirStroke}" stroke-width="1.15"/>
  <image x="${col2X + 4}" y="${row2Y + 4}" width="${fW - 8}" height="${fH - 8}" preserveAspectRatio="xMidYMid meet" href="${cUri}"/>

  <!-- Footnote -->
  <text x="16" y="${H - 12}" font-family="${FONT_ZH}" font-size="9.5" fill="${IC.mutedInk}">注：子图 (b)–(d) 严格对应子图 (a) 中虚线框 A/B/C 的原始高分辨率局部视图；来源归档文件 tsne_global 与 tsne_local_a/b/c（79.4% mAP 检查点）。</text>
</svg>
`;
  writeIdeaSvgAndHtml('appB_2_tsne_idea', svg, W, H);
}

// =====================================================================
// 3. Appendix B-3: EigenCAM RGB / NIR / TIR Paired Modalities Plate
//    Single-row 3-group paired layout (exact 1:2 pedestrian ratio preserved!)
// =====================================================================
{
  const W = 940;
  const H = 398;

  const groups = [
    {
      name: 'RGB 可见光模态',
      fill: IC.rgbFill, stroke: IC.rgbStroke, ink: IC.rgbInk,
      orig: ideaCropUri('ecam_rgb_orig.png'),
      cam: ideaCropUri('ecam_rgb_cam.png'),
      note: '响应聚焦上躯干与背包轮廓',
    },
    {
      name: 'NIR 近红外模态',
      fill: IC.nirFill, stroke: IC.nirStroke, ink: IC.nirInk,
      orig: ideaCropUri('ecam_nir_orig.png'),
      cam: ideaCropUri('ecam_nir_cam.png'),
      note: '与 RGB 互补聚焦躯干核心区',
    },
    {
      name: 'TIR 热红外模态',
      fill: IC.tirFill, stroke: IC.tirStroke, ink: IC.tirInk,
      orig: ideaCropUri('ecam_tir_orig.png'),
      cam: ideaCropUri('ecam_tir_cam.png'),
      note: '侧重热辐射轮廓边缘响应',
    },
  ];

  // Geometry: 3 groups across 940px; each group = 286px wide, gap = 22px (19 + 286*3 + 22*2 + 19 = 940)
  const gW = 286;
  const gGap = 22;
  const startX = 19;
  const tileW = 128;
  const tileH = 256; // exact 1:2 ratio (801x1603)!
  const imgY = 74;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="jet-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#000080"/>
      <stop offset="22%" stop-color="#0044FF"/>
      <stop offset="45%" stop-color="#00D4FF"/>
      <stop offset="68%" stop-color="#FFE600"/>
      <stop offset="88%" stop-color="#FF3300"/>
      <stop offset="100%" stop-color="#800000"/>
    </linearGradient>
  </defs>

  <rect x="0" y="0" width="${W}" height="${H}" fill="${IC.bg}"/>

  <!-- Header + Jet Colorbar -->
  <text x="19" y="23" font-family="${FONT_ZH}" font-size="12.6" font-weight="700" fill="${IC.ink}">跨模态 EigenCAM 特征响应可视化对比（RGB / NIR / TIR）</text>
  <g transform="translate(698, 12)">
    <text x="0" y="10" font-family="${FONT_ZH}" font-size="9.6" fill="${IC.subInk}">响应强度：低</text>
    <rect x="66" y="1" width="128" height="10" rx="2" fill="url(#jet-grad)" stroke="#CBD5E1" stroke-width="0.7"/>
    <text x="200" y="10" font-family="${FONT_ZH}" font-size="9.6" fill="${IC.subInk}">高</text>
  </g>
  <line x1="19" y1="32" x2="921" y2="32" stroke="#E5E7EB" stroke-width="1"/>

  ${groups.map((g, idx) => {
    const gx = startX + idx * (gW + gGap);
    const leftImgX = gx + 10;
    const rightImgX = gx + 10 + tileW + 10;
    return `
      <!-- Modality Group Header Pill -->
      ${box(gx, 41, gW, 24, { fill: g.fill, stroke: g.stroke, sw: 1.1, rx: 5 })}
      <text x="${gx + gW / 2}" y="57" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.4" font-weight="700" fill="${g.ink}">${g.name}</text>

      <!-- Paired Original + EigenCAM Tiles (100% lossless real pixels) -->
      <image x="${leftImgX}" y="${imgY}" width="${tileW}" height="${tileH}" preserveAspectRatio="none" href="${g.orig}"/>
      <rect x="${leftImgX}" y="${imgY}" width="${tileW}" height="${tileH}" fill="none" stroke="#CBD5E1" stroke-width="0.9"/>

      <image x="${rightImgX}" y="${imgY}" width="${tileW}" height="${tileH}" preserveAspectRatio="none" href="${g.cam}"/>
      <rect x="${rightImgX}" y="${imgY}" width="${tileW}" height="${tileH}" fill="none" stroke="${g.stroke}" stroke-width="1.1"/>

      <!-- Crisp Sub-captions -->
      <text x="${leftImgX + tileW / 2}" y="${imgY + tileH + 15}" text-anchor="middle" font-family="${FONT_ZH}" font-size="10.2" font-weight="600" fill="${IC.subInk}">原始输入</text>
      <text x="${rightImgX + tileW / 2}" y="${imgY + tileH + 15}" text-anchor="middle" font-family="${FONT_ZH}" font-size="10.2" font-weight="700" fill="${g.ink}">EigenCAM 响应图</text>
      <text x="${gx + gW / 2}" y="${imgY + tileH + 31}" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.4" fill="${IC.mutedInk}">${g.note}</text>
    `;
  }).join('\n')}

  <text x="19" y="${H - 11}" font-family="${FONT_ZH}" font-size="9.3" fill="${IC.mutedInk}">注：各模态图像均直接无损裁取自原始归档文件（eigencam_rgb/nir/tir.png），保留原始 1:2 行人比例，未对热力图叠加做二次处理。</text>
</svg>
`;
  writeIdeaSvgAndHtml('appB_3_eigencam_idea', svg, W, H);
}

console.log('Built IDEA-style Appendix B-1, B-2, and B-3.');
