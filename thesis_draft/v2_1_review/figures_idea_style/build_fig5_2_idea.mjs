import {
  IC, FONT_ZH, FONT_MONO,
  box, ideaMarkers, writeIdeaSvgAndHtml
} from './design_tokens_idea.mjs';

// Fig 5-2: Interaction Sequence Diagram in Unified IDEA/MambaPro Style
const W = 1040;
const H = 640;

const actors = [
  { name: '研究人员', sub: '操作触发', x: 100, fill: IC.neutralFill, stroke: IC.ink, ink: IC.ink },
  { name: 'React 前端', sub: 'Zustand 状态', x: 310, fill: IC.nirFill, stroke: IC.nirStroke, ink: IC.nirInk },
  { name: 'Vite 代理', sub: '本机 :5173', x: 520, fill: IC.amberFill, stroke: IC.amberStroke, ink: IC.amberInk },
  { name: 'Python 服务', sub: 'HTTPServer :8001', x: 730, fill: IC.rgbFill, stroke: IC.rgbStroke, ink: IC.rgbInk },
  { name: '本地归档', sub: 'RGB/NI/TI · PNG', x: 940, fill: IC.tirFill, stroke: IC.tirStroke, ink: IC.tirInk },
];

function msg(x1, x2, y, text, { color = IC.ink, marker = 'arr-blk', dash = '', badge = false, bFill = IC.rgbFill, bStroke = IC.rgbStroke, bInk = IC.rgbInk } = {}) {
  const dir = x2 > x1 ? 1 : -1;
  const x2Adj = x2 - dir * 5;
  const mid = (x1 + x2) / 2;
  const dashAttr = dash ? ` stroke-dasharray="${dash}"` : '';
  const maskW = Math.min(265, Math.max(120, Math.abs(x2 - x1) - 26));
  return `
    <line x1="${x1}" y1="${y}" x2="${x2Adj}" y2="${y}" stroke="${color}" stroke-width="1.45"${dashAttr} marker-end="url(#${marker})"/>
    ${badge ? `
      <rect x="${mid - 122}" y="${y - 22}" width="244" height="18" rx="4" fill="${bFill}" stroke="${bStroke}" stroke-width="0.95"/>
      <text x="${mid}" y="${y - 9.5}" text-anchor="middle" font-family="${FONT_ZH}" font-size="10.2" font-weight="700" fill="${bInk}">${text}</text>
    ` : `
      <rect x="${mid - maskW / 2}" y="${y - 21}" width="${maskW}" height="15" rx="3" fill="#FAFBFD" opacity="0.96"/>
      <text x="${mid}" y="${y - 9}" text-anchor="middle" font-family="${FONT_ZH}" font-size="10.4" fill="${IC.ink}">${text}</text>
    `}
  `;
}

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>${ideaMarkers()}</defs>
  <rect x="0" y="0" width="${W}" height="${H}" fill="${IC.bg}"/>

  ${actors.map(a => `<line x1="${a.x}" y1="78" x2="${a.x}" y2="612" stroke="#CBD5E1" stroke-width="1.3" stroke-dasharray="4,3"/>`).join('\n')}

  ${box(28, 94, 984, 174, { fill: '#FAFBFD', stroke: '#CBD5E1', sw: 1.1, rx: 9 })}
  <text x="44" y="116" font-family="${FONT_ZH}" font-size="12.5" font-weight="700" fill="${IC.ink}">(a) 随机样本抽取与三谱图像加载（以代表身份 000258 为例）</text>

  ${box(28, 282, 984, 134, { fill: '#FAFBFD', stroke: '#CBD5E1', sw: 1.1, rx: 9 })}
  <text x="44" y="304" font-family="${FONT_ZH}" font-size="12.5" font-weight="700" fill="${IC.nirInk}">(b) 有效档位图件直连加载（Top-1 / Top-5）</text>

  ${box(28, 430, 984, 176, { fill: '#FAFBFD', stroke: '#CBD5E1', sw: 1.1, rx: 9 })}
  <text x="44" y="452" font-family="${FONT_ZH}" font-size="12.5" font-weight="700" fill="${IC.trainInk}">(c) Top-10 缺件回退与切换恢复</text>

  ${actors.map(a => `
    <line x1="${a.x}" y1="124" x2="${a.x}" y2="260" stroke="#CBD5E1" stroke-width="1.15"/>
    <line x1="${a.x}" y1="312" x2="${a.x}" y2="408" stroke="#CBD5E1" stroke-width="1.15"/>
    <line x1="${a.x}" y1="460" x2="${a.x}" y2="596" stroke="#CBD5E1" stroke-width="1.15"/>
  `).join('\n')}

  ${actors.map(a => `
    ${box(a.x - 68, 26, 136, 52, { fill: a.fill, stroke: a.stroke, sw: 1.35, rx: 8 })}
    <text x="${a.x}" y="49" text-anchor="middle" font-family="${FONT_ZH}" font-size="12" font-weight="700" fill="${a.ink}">${a.name}</text>
    <text x="${a.x}" y="67" text-anchor="middle" font-family="${FONT_MONO}" font-size="9.5" fill="${IC.subInk}">${a.sub}</text>
  `).join('\n')}

  ${msg(100, 310, 148, '点击“随机抽样”', { color: IC.ink, marker: 'arr-blk' })}
  ${msg(310, 520, 176, 'GET /api/get_random_target_id', { color: IC.amberStroke, marker: 'arr-amb' })}
  ${msg(520, 730, 200, '代理转发至 :8001', { color: IC.amberStroke, marker: 'arr-amb' })}
  ${msg(730, 940, 220, '读取同名 RGB / NI / TI JPEG', { color: IC.rgbStroke, marker: 'arr-rgb' })}
  ${msg(730, 520, 248, '200 · 返回 PID 与三谱图像', { color: IC.rgbStroke, marker: 'arr-rgb', dash: '4,2.5' })}
  ${msg(520, 310, 248, '写入状态并并排显示三谱', { color: IC.rgbStroke, marker: 'arr-rgb', dash: '4,2.5' })}

  ${msg(310, 730, 338, '直连 GET /api/rank_image/000258/.../1/baseline', { color: IC.nirStroke, marker: 'arr-nir' })}
  ${msg(730, 940, 362, '按 (PID, K, 角色) 读取归档 PNG', { color: IC.nirStroke, marker: 'arr-nir' })}
  ${msg(940, 730, 386, '返回磁盘 PNG 字节流', { color: IC.nirStroke, marker: 'arr-nir', dash: '4,2.5' })}
  ${msg(730, 310, 400, 'HTTP 200 · 渲染排序图件（SHA-256 一致）', { color: IC.rgbStroke, marker: 'arr-rgb', dash: '4,2.5', badge: true, bFill: IC.rgbFill, bStroke: IC.rgbStroke, bInk: IC.rgbInk })}

  ${msg(100, 310, 482, '切换档位至 Top-10', { color: IC.ink, marker: 'arr-blk' })}
  ${msg(310, 730, 500, '直连请求 Top-10 排序 PNG', { color: IC.amberStroke, marker: 'arr-amb' })}
  ${msg(730, 310, 530, 'HTTP 404（缺件 JSON）· 前端显示占位图', { color: IC.trainStroke, marker: 'arr-trn', dash: '4,2.5', badge: true, bFill: IC.trainFill, bStroke: IC.trainStroke, bInk: IC.trainInk })}
  ${msg(310, 730, 560, '切回有效档位（Top-1 基线）并发起请求', { color: IC.nirStroke, marker: 'arr-nir' })}
  ${msg(730, 310, 590, 'HTTP 200 · 无需刷新页面即可恢复显示', { color: IC.rgbStroke, marker: 'arr-rgb', dash: '4,2.5', badge: true, bFill: IC.rgbFill, bStroke: IC.rgbStroke, bInk: IC.rgbInk })}
</svg>
`;

writeIdeaSvgAndHtml('fig5_2_sequence_idea', svg, W, H);
console.log('Built IDEA-style Fig 5-2 SVG & HTML.');
