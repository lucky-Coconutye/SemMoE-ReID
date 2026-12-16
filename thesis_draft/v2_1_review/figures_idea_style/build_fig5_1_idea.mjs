import {
  IC, FONT_ZH, FONT_MONO,
  box, ideaMarkers, writeIdeaSvgAndHtml
} from './design_tokens_idea.mjs';

// Fig 5-1: 4-Layer System Architecture in Unified IDEA/MambaPro Style
const W = 1040;
const H = 580;

const layers = [
  {
    y: 28, h: 100, num: '01', name: '离线计算与导出层', sub: 'Offline Pipeline',
    lFill: IC.rgbFill, lStroke: IC.rgbStroke, lInk: IC.rgbInk,
    leftTitle: 'RGB / NIR / TIR 配对测试样本',
    leftSub: 'RGBNT201（30 身份 · 836 组同名文件）',
    rightTitle: '模型推理、候选排序与复合图导出',
    rightSub: '按基线 / 优化角色生成排序 PNG 与运行摘要',
  },
  {
    y: 158, h: 100, num: '02', name: '本地归档存储层', sub: 'Local Snapshot',
    lFill: IC.nirFill, lStroke: IC.nirStroke, lInk: IC.nirInk,
    leftTitle: '三谱静态样本目录',
    leftSub: 'RGB / NI / TI 按完整文件名（帧粒度）索引',
    rightTitle: '离线排序图件归档目录',
    rightSub: '按 (PID, K, 角色) 索引：Top-1 60 份 · Top-5 6 份 · Top-10 0 份',
  },
  {
    y: 288, h: 100, num: '03', name: '本地文件服务层', sub: 'Python HTTP :8001',
    lFill: IC.amberFill, lStroke: IC.amberStroke, lInk: IC.amberInk,
    leftTitle: '样本抽取与静态图像接口',
    leftSub: 'GET /api/get_random_target_id · /datasets/{dir}/{file}',
    rightTitle: '排序图件直连分发与缺件响应',
    rightSub: 'GET /api/rank_image/{p}/{m}/{K}/{r}（存在 200 / 缺件 404）',
  },
  {
    y: 444, h: 106, num: '04', name: '交互复查前端层', sub: 'React + Vite :5173',
    lFill: IC.trainFill, lStroke: IC.trainStroke, lInk: IC.trainInk,
    leftTitle: '目标样本面板（帧级三谱并排）',
    leftSub: 'Zustand 共享当前 PID 与三路地址，支持模态观察标记',
    rightTitle: '检索结果面板（身份级图件复查）',
    rightSub: '切换 Top-K 档位与模型角色；404 占位回退并可切回恢复',
  }
];

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>${ideaMarkers()}</defs>
  <rect x="0" y="0" width="${W}" height="${H}" fill="${IC.bg}"/>

  ${layers.map((L, idx) => `
    ${box(28, L.y, 984, L.h, { fill: '#FAFBFD', stroke: '#CBD5E1', sw: 1.15, rx: 9 })}
    ${box(40, L.y + 16, 158, L.h - 32, { fill: L.lFill, stroke: L.lStroke, sw: 1.35, rx: 7 })}
    <text x="119" y="${L.y + 42}" text-anchor="middle" font-family="${FONT_ZH}" font-size="12.2" font-weight="700" fill="${L.lInk}">${L.num} · ${L.name}</text>
    <text x="119" y="${L.y + 62}" text-anchor="middle" font-family="${FONT_MONO}" font-size="9.8" fill="${IC.subInk}">${L.sub}</text>

    ${box(218, L.y + 18, 360, L.h - 36, { fill: '#FFFFFF', stroke: IC.rgbStroke, sw: 1.25, rx: 7 })}
    <text x="398" y="${L.y + 43}" text-anchor="middle" font-family="${FONT_ZH}" font-size="12" font-weight="700" fill="${IC.ink}">${L.leftTitle}</text>
    <text x="398" y="${L.y + 65}" text-anchor="middle" font-family="${idx === 2 ? FONT_MONO : FONT_ZH}" font-size="${idx === 2 ? '9.5' : '10.4'}" fill="${IC.subInk}">${L.leftSub}</text>

    ${box(612, L.y + 18, 386, L.h - 36, { fill: IC.nirFill, stroke: IC.nirStroke, sw: 1.4, rx: 7 })}
    <text x="805" y="${L.y + 43}" text-anchor="middle" font-family="${FONT_ZH}" font-size="12" font-weight="700" fill="${IC.nirInk}">${L.rightTitle}</text>
    <text x="805" y="${L.y + 65}" text-anchor="middle" font-family="${idx === 2 ? FONT_MONO : FONT_ZH}" font-size="${idx === 2 ? '9.4' : '10.4'}" fill="${IC.subInk}">${L.rightSub}</text>
  `).join('\n')}

  <line x1="578" y1="78" x2="608" y2="78" stroke="${IC.ink}" stroke-width="1.45" marker-end="url(#arr-blk)"/>

  <line x1="398" y1="110" x2="398" y2="172" stroke="${IC.rgbStroke}" stroke-width="1.5" marker-end="url(#arr-rgb)"/>
  <line x1="805" y1="110" x2="805" y2="172" stroke="${IC.nirStroke}" stroke-width="1.55" marker-end="url(#arr-nir)"/>

  <line x1="398" y1="240" x2="398" y2="302" stroke="${IC.rgbStroke}" stroke-width="1.5" marker-end="url(#arr-rgb)"/>
  <line x1="805" y1="240" x2="805" y2="302" stroke="${IC.nirStroke}" stroke-width="1.55" marker-end="url(#arr-nir)"/>

  <line x1="398" y1="370" x2="398" y2="458" stroke="${IC.rgbStroke}" stroke-width="1.5" marker-end="url(#arr-rgb)"/>
  ${box(290, 402, 216, 28, { fill: IC.amberFill, stroke: IC.amberStroke, sw: 1.2, rx: 5 })}
  <text x="398" y="420" text-anchor="middle" font-family="${FONT_ZH}" font-size="10.4" font-weight="700" fill="${IC.amberInk}">JSON / JPEG 经 Vite (:5173) 代理</text>

  <line x1="805" y1="370" x2="805" y2="458" stroke="${IC.nirStroke}" stroke-width="1.6" marker-end="url(#arr-nir)"/>
  ${box(694, 402, 222, 28, { fill: IC.nirFill, stroke: IC.nirStroke, sw: 1.25, rx: 5 })}
  <text x="805" y="420" text-anchor="middle" font-family="${FONT_ZH}" font-size="10.4" font-weight="700" fill="${IC.nirInk}">排序 PNG 直连本地服务 (:8001)</text>

  <line x1="578" y1="497" x2="608" y2="497" stroke="${IC.amberStroke}" stroke-width="1.5" marker-end="url(#arr-amb)"/>
  <text x="593" y="489" text-anchor="middle" font-family="${FONT_MONO}" font-size="9.5" font-weight="700" fill="${IC.amberInk}">PID</text>
</svg>
`;

writeIdeaSvgAndHtml('fig5_1_system_idea', svg, W, H);
console.log('Built IDEA-style Fig 5-1 SVG & HTML.');
