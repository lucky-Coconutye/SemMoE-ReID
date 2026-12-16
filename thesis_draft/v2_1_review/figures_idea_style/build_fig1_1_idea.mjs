import {
  IC, FONT_ZH, FONT_SERIF,
  box, ideaMarkers, writeIdeaSvgAndHtml
} from './design_tokens_idea.mjs';

// Fig 1-1: Problem -> Method -> Evidence Roadmap in Unified IDEA/MambaPro Style
const W = 1040;
const H = 560;

const cols = [
  {
    x: 118, w: 288,
    fill: IC.rgbFill, stroke: IC.rgbStroke, ink: IC.rgbInk, badge: '#C5E0B4', arr: 'arr-rgb',
    ch: '第 3 章 · 视觉特征增强',
    qTitle: '问题一：局部尺度线索缺失',
    qBody1: 'MambaPro 全局 CLS 标记直通读出，',
    qBody2: '缺少显式多尺度图块分组统计补充。',
    mTitle: 'MS-MoE 多尺度混合专家',
    mBody1: '一维分组 (<tspan font-family="\'Times New Roman\', serif" font-style="italic">s</tspan> ∈ {4, 8, 16}) + 残差专家，',
    mBody2: '样本条件门控更新 CLS，保留 MA 扫描。',
    eTitle: '理论推导与 RGBNT201 实证',
    eBody1: '组内偏移均值嵌套推导；12 次同种子复跑',
    eBody2: '对照最佳验证轮 (80.8%) 与第 60 轮。',
  },
  {
    x: 422, w: 288,
    fill: IC.nirFill, stroke: IC.nirStroke, ink: IC.nirInk, badge: '#B4C7E7', arr: 'arr-nir',
    ch: '第 4 章 · 语义引导融合',
    qTitle: '问题二：文本接入位置与条件',
    qBody1: '图像派生属性常被异身份共享，',
    qBody2: '需界定聚合前后接入位置与配置表现。',
    mTitle: '离线分谱缓存 + 双接口设计',
    mBody1: '按键查表 (<tspan font-family="\'Times New Roman\', serif" font-style="italic">d, k</tspan><tspan dy="2" font-size="7.5" font-family="\'Times New Roman\', serif" font-style="italic">i</tspan><tspan dy="-2">, </tspan><tspan font-family="\'Times New Roman\', serif" font-style="italic">m</tspan>) 缓存冻结 CLIP 向量，',
    mBody2: '设计聚合后 CMTF 与聚合前 IMSG 接口。',
    eTitle: '三库静态核查与归档对照',
    eBody1: '核查三库 18 份 IDEA 标注对齐与空描述；',
    eBody2: 'MSVR310 同批次对照呈正负配置差异。',
  },
  {
    x: 726, w: 288,
    fill: IC.tirFill, stroke: IC.tirStroke, ink: IC.tirInk, badge: '#F2C1BD', arr: 'arr-tir',
    ch: '第 5 章 · 检索可视化系统',
    qTitle: '问题三：结果个例复查断层',
    qBody1: '全库 mAP/Rank-1 难以定位错排线索，',
    qBody2: '离线三谱样本与排序图件缺乏统一入口。',
    mTitle: '四层离线检索结果复查原型',
    mBody1: '离线导出 → 本地归档 → Python 服务 →',
    mBody2: 'React 交互浏览、档位/角色切换与恢复。',
    eTitle: '本地快照验收与一致性校验',
    eBody1: '836 组三谱快照核对；代表身份 4 项响应',
    eBody2: 'SHA-256 校验通过，Top-10 缺件可恢复。',
  }
];

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>${ideaMarkers()}</defs>
  <rect x="0" y="0" width="${W}" height="${H}" fill="${IC.bg}"/>

  <!-- Top Foundation Banner -->
  ${box(118, 28, 896, 56, { fill: IC.frozenFill, stroke: IC.ink, sw: 1.35, rx: 8 })}
  <text x="566" y="51" text-anchor="middle" font-family="${FONT_ZH}" font-size="14" font-weight="700" fill="${IC.ink}">配对多光谱目标重识别（<tspan fill="${IC.rgbInk}">RGB</tspan> / <tspan fill="${IC.nirInk}">NIR</tspan> / <tspan fill="${IC.tirInk}">TIR</tspan>）方法与可视化系统研究</text>
  <text x="566" y="72" text-anchor="middle" font-family="${FONT_ZH}" font-size="10.8" fill="${IC.subInk}">第 1–2 章 · 任务界定、RGBNT201 / RGBNT100 / MSVR310 评估协议与 MambaPro 视觉基线</text>

  <!-- Left Tier Labels -->
  ${box(28, 114, 72, 90, { fill: IC.neutralFill, stroke: IC.neutralStroke, sw: 1.2, rx: 7 })}
  <text x="64" y="154" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.8" font-weight="700" fill="${IC.ink}">研究问题</text>
  <text x="64" y="174" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.5" fill="${IC.mutedInk}">（§1.2.4）</text>

  ${box(28, 232, 72, 114, { fill: IC.trainFill, stroke: IC.trainStroke, sw: 1.35, rx: 7, dash: '4,2.5' })}
  <text x="64" y="284" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.8" font-weight="700" fill="${IC.trainInk}">核心方法</text>
  <text x="64" y="304" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.5" fill="${IC.trainInk}">（第 3–5 章）</text>

  ${box(28, 376, 72, 90, { fill: IC.amberFill, stroke: IC.amberStroke, sw: 1.3, rx: 7 })}
  <text x="64" y="416" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.8" font-weight="700" fill="${IC.amberInk}">核查证据</text>
  <text x="64" y="436" text-anchor="middle" font-family="${FONT_ZH}" font-size="9.5" fill="${IC.amberInk}">（实验/验收）</text>

  <!-- Top Bus -->
  <line x1="566" y1="84" x2="566" y2="98" stroke="${IC.ink}" stroke-width="1.35"/>
  <line x1="262" y1="98" x2="870" y2="98" stroke="${IC.ink}" stroke-width="1.35"/>

  ${cols.map(col => {
    const cx = col.x + col.w / 2;
    return `
      <line x1="${cx}" y1="98" x2="${cx}" y2="110" stroke="${IC.ink}" stroke-width="1.35" marker-end="url(#arr-blk)"/>
      ${box(col.x, 114, col.w, 90, { fill: '#FFFFFF', stroke: IC.neutralStroke, sw: 1.25, rx: 8 })}
      <text x="${cx}" y="140" text-anchor="middle" font-family="${FONT_ZH}" font-size="12" font-weight="700" fill="${IC.ink}">${col.qTitle}</text>
      <text x="${cx}" y="164" text-anchor="middle" font-family="${FONT_ZH}" font-size="10.4" fill="${IC.subInk}">${col.qBody1}</text>
      <text x="${cx}" y="183" text-anchor="middle" font-family="${FONT_ZH}" font-size="10.4" fill="${IC.subInk}">${col.qBody2}</text>

      <line x1="${cx}" y1="204" x2="${cx}" y2="228" stroke="${col.stroke}" stroke-width="1.5" marker-end="url(#${col.arr})"/>

      ${box(col.x, 232, col.w, 114, { fill: col.fill, stroke: col.stroke, sw: 1.6, rx: 8, dash: '5,3' })}
      <rect x="${col.x + 12}" y="242" width="${col.w - 24}" height="22" rx="4" fill="${col.badge}"/>
      <text x="${cx}" y="257" text-anchor="middle" font-family="${FONT_ZH}" font-size="11" font-weight="700" fill="${col.ink}">${col.ch}</text>
      <text x="${cx}" y="286" text-anchor="middle" font-family="${FONT_ZH}" font-size="12.2" font-weight="700" fill="${IC.ink}">${col.mTitle}</text>
      <text x="${cx}" y="308" text-anchor="middle" font-family="${FONT_ZH}" font-size="10.2" fill="${IC.subInk}">${col.mBody1}</text>
      <text x="${cx}" y="328" text-anchor="middle" font-family="${FONT_ZH}" font-size="10.2" fill="${IC.subInk}">${col.mBody2}</text>

      <line x1="${cx}" y1="346" x2="${cx}" y2="372" stroke="${IC.amberStroke}" stroke-width="1.45" marker-end="url(#arr-amb)"/>

      ${box(col.x, 376, col.w, 90, { fill: IC.amberFill, stroke: IC.amberStroke, sw: 1.3, rx: 8 })}
      <text x="${cx}" y="401" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.8" font-weight="700" fill="${IC.amberInk}">${col.eTitle}</text>
      <text x="${cx}" y="425" text-anchor="middle" font-family="${FONT_ZH}" font-size="10.2" fill="${IC.ink}">${col.eBody1}</text>
      <text x="${cx}" y="444" text-anchor="middle" font-family="${FONT_ZH}" font-size="10.2" fill="${IC.ink}">${col.eBody2}</text>

      <line x1="${cx}" y1="466" x2="${cx}" y2="482" stroke="${IC.ink}" stroke-width="1.25"/>
    `;
  }).join('\n')}

  <line x1="406" y1="289" x2="418" y2="289" stroke="${IC.ink}" stroke-width="1.35" stroke-dasharray="3,2" marker-end="url(#arr-blk)"/>
  <line x1="710" y1="289" x2="722" y2="289" stroke="${IC.ink}" stroke-width="1.35" stroke-dasharray="3,2" marker-end="url(#arr-blk)"/>

  <line x1="262" y1="482" x2="870" y2="482" stroke="${IC.ink}" stroke-width="1.25"/>
  <line x1="566" y1="482" x2="566" y2="494" stroke="${IC.ink}" stroke-width="1.35" marker-end="url(#arr-blk)"/>
  ${box(118, 498, 896, 36, { fill: IC.frozenFill, stroke: IC.neutralStroke, sw: 1.2, rx: 8 })}
  <text x="566" y="520" text-anchor="middle" font-family="${FONT_ZH}" font-size="11.4" fill="${IC.ink}"><tspan font-weight="700" fill="${IC.nirInk}">第 6 章 · 总结与展望</tspan>：归纳三项结论与证据边界，规划匹配条件消融及逐帧元数据溯源</text>
</svg>
`;

writeIdeaSvgAndHtml('fig1_1_framework_idea', svg, W, H);
console.log('Built IDEA-style Fig 1-1 SVG & HTML.');
