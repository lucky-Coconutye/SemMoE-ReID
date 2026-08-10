from copy import deepcopy
from pathlib import Path

from docx import Document
from docx.enum.table import WD_ALIGN_VERTICAL, WD_ROW_HEIGHT_RULE
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK, WD_LINE_SPACING
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Inches, Pt, RGBColor
from PIL import Image, ImageDraw, ImageFont


ROOT = Path("/Users/coconutye/Documents/Mambapro")
SOURCE = Path("/Users/coconutye/Desktop/中期考核.docx")
OUTPUT = ROOT / "中期考核_MambaPro三模态行人重识别_完成版.docx"


def load_font(size, bold=False):
    candidates = [
        "/System/Library/Fonts/PingFang.ttc",
        "/System/Library/Fonts/Supplemental/Arial Bold.ttf" if bold else
        "/System/Library/Fonts/Supplemental/Arial.ttf",
    ]
    for path in candidates:
        if Path(path).exists():
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def fit_image(image, size):
    canvas = Image.new("RGB", size, "white")
    copy = image.copy()
    copy.thumbnail(size, Image.Resampling.LANCZOS)
    canvas.paste(copy, ((size[0] - copy.width) // 2, (size[1] - copy.height) // 2))
    return canvas


def prepare_visual_panels():
    visual_dir = ROOT / "remote_visuals"

    rank = Image.open(visual_dir / "multimodal_ranked_list_000258_top10_your_model.png").convert("RGB")
    modality_rows = [("RGB", 0, 1180), ("NIR", 1180, 2360), ("TIR", 2360, rank.height)]
    for modality, top, bottom in modality_rows:
        rank.crop((0, top, 4050, bottom)).save(
            visual_dir / f"rank_{modality.lower()}_1_5.png", quality=95
        )
        rank.crop((3950, top, rank.width, bottom)).save(
            visual_dir / f"rank_{modality.lower()}_6_10.png", quality=95
        )

    tsne = Image.open(visual_dir / "tsne_moe.png").convert("RGB")
    tsne.save(visual_dir / "tsne_global.png", quality=95)
    tsne.crop((0, 250, 1800, 1650)).save(visual_dir / "tsne_local_a.png", quality=95)
    tsne.crop((1550, 250, 3564, 1650)).save(visual_dir / "tsne_local_b.png", quality=95)
    tsne.crop((850, 1250, 2850, 2850)).save(visual_dir / "tsne_local_c.png", quality=95)

    eigencam = Image.open(visual_dir / "eigencam_000299.png").convert("RGB")
    row_height = eigencam.height // 3
    eigencam.crop((0, 0, eigencam.width, row_height)).save(visual_dir / "eigencam_rgb.png", quality=95)
    eigencam.crop((0, row_height, eigencam.width, row_height * 2)).save(
        visual_dir / "eigencam_nir.png", quality=95
    )
    eigencam.crop((0, row_height * 2, eigencam.width, eigencam.height)).save(
        visual_dir / "eigencam_tir.png", quality=95
    )


prepare_visual_panels()


def clear_cell(cell):
    tc = cell._tc
    for child in list(tc):
        if child.tag != qn("w:tcPr"):
            tc.remove(child)
    tc.add_p()


def set_cell_margins(cell, top=100, start=130, bottom=100, end=130):
    tc = cell._tc
    tc_pr = tc.get_or_add_tcPr()
    tc_mar = tc_pr.first_child_found_in("w:tcMar")
    if tc_mar is None:
        tc_mar = OxmlElement("w:tcMar")
        tc_pr.append(tc_mar)
    for m, value in (("top", top), ("start", start), ("bottom", bottom), ("end", end)):
        node = tc_mar.find(qn(f"w:{m}"))
        if node is None:
            node = OxmlElement(f"w:{m}")
            tc_mar.append(node)
        node.set(qn("w:w"), str(value))
        node.set(qn("w:type"), "dxa")


def set_repeat_table_header(row):
    tr_pr = row._tr.get_or_add_trPr()
    tbl_header = OxmlElement("w:tblHeader")
    tbl_header.set(qn("w:val"), "true")
    tr_pr.append(tbl_header)


def allow_row_split(row):
    tr_pr = row._tr.get_or_add_trPr()
    for child in list(tr_pr):
        if child.tag == qn("w:cantSplit"):
            tr_pr.remove(child)
    row.height = None
    row.height_rule = WD_ROW_HEIGHT_RULE.AUTO


def set_run_font(run, size=10.5, bold=False, color=None, font="宋体"):
    run.font.name = font
    run._element.rPr.rFonts.set(qn("w:eastAsia"), font)
    run.font.size = Pt(size)
    run.font.bold = bold
    if color:
        run.font.color.rgb = RGBColor(*color)


def format_paragraph(p, first_line=True, space_after=3, line=1.25, align=WD_ALIGN_PARAGRAPH.JUSTIFY):
    p.alignment = align
    pf = p.paragraph_format
    pf.space_before = Pt(0)
    pf.space_after = Pt(space_after)
    pf.line_spacing_rule = WD_LINE_SPACING.SINGLE
    pf.line_spacing = line
    if first_line:
        pf.first_line_indent = Pt(21)


def add_body(cell, text, bold_lead=None):
    p = cell.add_paragraph()
    format_paragraph(p)
    if bold_lead and text.startswith(bold_lead):
        r1 = p.add_run(bold_lead)
        set_run_font(r1, bold=True)
        r2 = p.add_run(text[len(bold_lead):])
        set_run_font(r2)
    else:
        r = p.add_run(text)
        set_run_font(r)
    return p


def add_heading(cell, text, level=1):
    p = cell.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.LEFT
    pf = p.paragraph_format
    pf.space_before = Pt(7 if level == 1 else 4)
    pf.space_after = Pt(4)
    pf.keep_with_next = True
    r = p.add_run(text)
    if level == 1:
        set_run_font(r, size=12, bold=True, color=(31, 78, 121), font="黑体")
    else:
        set_run_font(r, size=11, bold=True, color=(54, 95, 145), font="黑体")
    return p


def add_bullet(cell, text):
    p = cell.add_paragraph(style=None)
    p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
    p.paragraph_format.left_indent = Pt(20)
    p.paragraph_format.first_line_indent = Pt(-12)
    p.paragraph_format.space_after = Pt(2)
    p.paragraph_format.line_spacing = 1.2
    r = p.add_run("● ")
    set_run_font(r, size=9.5, bold=True, color=(31, 78, 121))
    r = p.add_run(text)
    set_run_font(r, size=10.2)
    return p


def add_picture(cell, path, width_inches, caption):
    p = cell.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_before = Pt(5)
    p.paragraph_format.space_after = Pt(2)
    p.paragraph_format.keep_with_next = True
    p.add_run().add_picture(str(path), width=Inches(width_inches))
    cap = cell.add_paragraph()
    cap.alignment = WD_ALIGN_PARAGRAPH.CENTER
    cap.paragraph_format.space_after = Pt(5)
    r = cap.add_run(caption)
    set_run_font(r, size=9, font="宋体")


def add_picture_grid(cell, items, columns=2, picture_width=2.45):
    rows = (len(items) + columns - 1) // columns
    grid = cell.add_table(rows=rows, cols=columns)
    grid.autofit = False
    for index, (path, caption) in enumerate(items):
        target = grid.cell(index // columns, index % columns)
        set_cell_margins(target, top=50, start=50, bottom=50, end=50)
        target.text = ""
        p = target.paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p.paragraph_format.space_after = Pt(2)
        p.add_run().add_picture(str(path), width=Inches(picture_width))
        cap = target.add_paragraph()
        cap.alignment = WD_ALIGN_PARAGRAPH.CENTER
        cap.paragraph_format.space_after = Pt(2)
        r = cap.add_run(caption)
        set_run_font(r, size=8.5)
    for index in range(len(items), rows * columns):
        grid.cell(index // columns, index % columns).text = ""
    spacer = cell.add_paragraph()
    spacer.paragraph_format.space_after = Pt(2)
    return grid


def shade_cell(cell, fill):
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = tc_pr.find(qn("w:shd"))
    if shd is None:
        shd = OxmlElement("w:shd")
        tc_pr.append(shd)
    shd.set(qn("w:fill"), fill)


def set_cell_text(cell, text, bold=False, size=9.5, color=None, align=WD_ALIGN_PARAGRAPH.CENTER):
    cell.text = ""
    p = cell.paragraphs[0]
    p.alignment = align
    p.paragraph_format.space_after = Pt(0)
    r = p.add_run(text)
    set_run_font(r, size=size, bold=bold, color=color)
    cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER


def set_table_borders(table, color="A6A6A6", size="6"):
    tbl_pr = table._tbl.tblPr
    borders = tbl_pr.first_child_found_in("w:tblBorders")
    if borders is None:
        borders = OxmlElement("w:tblBorders")
        tbl_pr.append(borders)
    for edge in ("top", "left", "bottom", "right", "insideH", "insideV"):
        node = borders.find(qn(f"w:{edge}"))
        if node is None:
            node = OxmlElement(f"w:{edge}")
            borders.append(node)
        node.set(qn("w:val"), "single")
        node.set(qn("w:sz"), size)
        node.set(qn("w:space"), "0")
        node.set(qn("w:color"), color)


def add_result_table(cell, headers, rows, widths=None):
    table = cell.add_table(rows=1, cols=len(headers))
    set_table_borders(table)
    table.autofit = False
    hdr = table.rows[0].cells
    for i, text in enumerate(headers):
        set_cell_text(hdr[i], text, bold=True, size=9.2, color=(255, 255, 255))
        shade_cell(hdr[i], "4F81BD")
    for values in rows:
        cells = table.add_row().cells
        for i, value in enumerate(values):
            set_cell_text(
                cells[i],
                str(value),
                size=9.0,
                align=WD_ALIGN_PARAGRAPH.LEFT if i == 0 else WD_ALIGN_PARAGRAPH.CENTER,
            )
            if len(table.rows) % 2 == 1:
                shade_cell(cells[i], "EAF2F8")
    if widths:
        for i, width in enumerate(widths):
            table.columns[i].width = Cm(width)
            table._tbl.tblGrid.gridCol_lst[i].set(qn("w:w"), str(int(Cm(width).emu / 635)))
        for row in table.rows:
            for i, width in enumerate(widths):
                row.cells[i].width = Cm(width)
    p = cell.add_paragraph()
    p.paragraph_format.space_after = Pt(2)
    return table


def add_page_break(cell):
    p = cell.add_paragraph()
    p.add_run().add_break(WD_BREAK.PAGE)


doc = Document(str(SOURCE))
table = doc.tables[0]

# Keep the school form and signature rows, but allow the main research row to grow.
main_row = table.rows[2]
allow_row_split(main_row)
main_cell = table.cell(2, 1)
clear_cell(main_cell)
set_cell_margins(main_cell, top=120, start=160, bottom=120, end=160)
main_cell.vertical_alignment = WD_ALIGN_VERTICAL.TOP

add_heading(main_cell, "一、研究生课程学习情况", 1)
add_body(
    main_cell,
    "已完成培养方案规定的课程学习与学分要求，包括公共学位课、专业基础课和专业选修课，课程成绩合格。课程学习期间重点掌握了深度学习、计算机视觉、多模态学习及人工智能相关理论，为后续开展多模态行人重识别研究奠定了基础。",
)

add_heading(main_cell, "二、学位论文研究进展", 1)
add_heading(main_cell, "1. 研究背景与总体目标", 2)
add_body(
    main_cell,
    "行人重识别旨在从跨摄像头、跨场景图像中检索同一身份目标。传统可见光方法在夜间、弱光、遮挡等条件下容易出现性能下降。RGB、近红外（NIR）和热红外（TIR）三模态信息具有明显互补性，但同时存在成像机制差异和语义鸿沟。本课题围绕“多粒度视觉表征不足”和“跨模态语义对齐不足”两个问题，以MambaPro为基础框架，分别开展多尺度动态专家融合和文本语义引导研究。",
)
add_picture(main_cell, ROOT / "research_overview.png", 5.75, "图1  课题总体研究路线")

add_heading(main_cell, "2. 前期基础工作与Baseline复现", 2)
add_bullet(main_cell, "系统调研多模态行人重识别、CLIP视觉语言预训练、Vision Transformer、Mamba状态空间模型和混合专家网络等相关研究。")
add_bullet(main_cell, "完成RGBNT201、RGBNT100和MSVR310三模态数据集的整理，掌握训练集、查询集和测试集的数据组织与评价协议。")
add_bullet(main_cell, "完成MambaPro代码复现与训练流程梳理。模型采用CLIP ViT-B/16提取三模态视觉特征，并通过Mamba Aggregation建模模态内与模态间关系。")
add_bullet(main_cell, "建立ID分类损失、Triplet Loss及mAP、Rank-1、Rank-5、Rank-10等评价体系，并完成日志、权重和可视化工具整理。")
add_body(
    main_cell,
    "当前不同训练配置下的MambaPro基线结果约为73.3%～76.6% mAP。由于随机种子、学习率调度和训练策略存在差异，后续将进一步统一实验协议，保证各改进方法之间的公平比较。",
)

add_page_break(main_cell)
add_heading(main_cell, "3. IDEA01：多尺度滑动窗口与动态专家融合", 2)
add_body(
    main_cell,
    "研究动机：原始MambaPro能够完成RGB、NIR和TIR三模态融合，但对CLIP Patch Token中的多粒度信息利用不足。行人身份判别既依赖衣服纹理、鞋子和背包等局部细节，也依赖身体区域结构及整体轮廓，固定尺度特征难以同时适配不同样本和不同模态。",
    bold_lead="研究动机：",
)
add_body(
    main_cell,
    "方法设计：在CLIP视觉主干输出的Patch Token序列上构建4、8、16三种尺度的一维滑动窗口，分别提取细粒度纹理、中尺度结构和全局上下文特征；为三个尺度配置独立专家网络，由门控网络根据样本内容动态预测专家权重，并将加权融合结果以残差方式注入CLS Token。增强后的三模态特征继续进入原MambaPro的Mamba Aggregation模块。",
    bold_lead="方法设计：",
)
add_picture(main_cell, ROOT / "idea01_architecture.png", 5.8, "图2  IDEA01总体架构及多尺度动态专家模块")

add_heading(main_cell, "4. IDEA01阶段性实验结果", 2)
add_result_table(
    main_cell,
    ["方法/尺度组合", "mAP", "Rank-1", "说明"],
    [
        ["MambaPro Baseline", "73.3%～76.6%", "—", "不同配置记录"],
        ["双尺度 8+16 + MoE", "73.6%", "—", "尺度互补不足"],
        ["双尺度 4+8 + MoE", "76.8%", "—", "局部与区域融合"],
        ["双尺度 4+16 + MoE", "77.8%", "—", "局部与全局融合"],
        ["三尺度 4+8+16 + MoE", "80.5%", "84.6%", "当前最佳结果"],
    ],
    widths=[6.2, 2.2, 2.2, 4.4],
)
add_body(
    main_cell,
    "三尺度组合取得当前最佳结果，说明局部纹理、区域结构和整体轮廓具有互补性。相较早期同配置基线记录，mAP提升约7.2个百分点。实验同时发现，训练后期门控权重可能接近[0.98, 0.01, 0.01]，存在专家向单一尺度集中的现象，说明门控网络学习到了尺度偏好，但专家分工和路由均衡性仍需优化。",
)

add_page_break(main_cell)
add_heading(main_cell, "5. IDEA01可视化分析", 2)
add_heading(main_cell, "（1）训练动态与专家路由分析", 2)
add_picture(
    main_cell,
    ROOT / "remote_visuals" / "RGBNT201_79.4mAP_MoE.png",
    5.35,
    "图3  模型性能与专家权重变化（现有79.4% mAP模型）",
)
add_body(
    main_cell,
    "图3将检索性能和三个尺度专家的平均路由权重放在同一坐标系中，用于分析“尺度选择”与“性能变化”之间的对应关系。",
)
add_result_table(
    main_cell,
    ["训练阶段", "主要现象", "阶段解释"],
    [
        ["前期（约5～15轮）", "mAP与Rank-1较低，专家权重仍在调整", "模型尚未形成稳定的尺度偏好"],
        ["快速提升期（约15～30轮）", "检索性能明显上升，4×4专家权重快速增加", "细粒度纹理对身份判别贡献增强"],
        ["稳定期（30轮以后）", "mAP稳定在79%左右，4×4专家占据主导", "路由已收敛，但专家利用趋于不均衡"],
    ],
    widths=[3.3, 6.2, 5.5],
)
add_body(
    main_cell,
    "阶段结论：多尺度MoE能够促进性能提升，但当前门控逐渐集中到4×4专家，说明细粒度分支贡献较大，同时也暴露出8×8和16×16专家训练不足的问题。后续将通过负载均衡损失、温度系数和Top-K路由改善专家分工。",
    bold_lead="阶段结论：",
)

add_page_break(main_cell)
add_heading(main_cell, "（2）特征空间分布分析", 2)
add_picture_grid(
    main_cell,
    [
        (ROOT / "remote_visuals" / "tsne_global.png", "（a）全局分布"),
        (ROOT / "remote_visuals" / "tsne_local_a.png", "（b）局部A：类间分离"),
        (ROOT / "remote_visuals" / "tsne_local_b.png", "（c）局部B：紧密聚类"),
        (ROOT / "remote_visuals" / "tsne_local_c.png", "（d）局部C：同类多簇"),
    ],
    columns=2,
    picture_width=2.35,
)
add_body(main_cell, "图4  IDEA01特征的t-SNE全局与局部多视图")
add_body(
    main_cell,
    "图4左上为整体嵌入分布，其余三幅为同一t-SNE结果的典型区域放大，用于同时观察全局类间关系、局部紧密聚类和同一身份被分成多个子簇的现象。",
)
add_result_table(
    main_cell,
    ["分析节点", "可视化现象", "说明"],
    [
        ["类内紧致性", "同一颜色样本大多形成局部紧密簇", "模型能够提取较稳定的身份共享特征"],
        ["类间可分性", "多数不同颜色簇之间保持明显间隔", "身份判别边界较清晰，误匹配风险降低"],
        ["同类多簇现象", "少数身份在二维空间中分裂为两个子簇", "可能由RGB/NIR/TIR模态差异或姿态变化引起"],
        ["局限性", "当前仅展示30个身份且为二维降维结果", "需结合全测试集指标和检索图共同判断"],
    ],
    widths=[3.2, 6.3, 5.5],
)
add_body(
    main_cell,
    "阶段结论：IDEA01已形成较好的身份聚类结构，但部分身份仍存在跨模态子簇分离，说明多尺度视觉增强提升了判别能力，却没有完全消除模态鸿沟，这也构成IDEA02引入文本语义锚点的直接依据。",
    bold_lead="阶段结论：",
)

add_page_break(main_cell)
add_heading(main_cell, "（3）跨模态注意力响应分析", 2)
add_picture_grid(
    main_cell,
    [
        (ROOT / "remote_visuals" / "eigencam_rgb.png", "（a）RGB原图与响应"),
        (ROOT / "remote_visuals" / "eigencam_nir.png", "（b）NIR原图与响应"),
        (ROOT / "remote_visuals" / "eigencam_tir.png", "（c）TIR原图与响应"),
    ],
    columns=3,
    picture_width=1.55,
)
add_body(main_cell, "图5  RGB、NIR和TIR三模态EigenCAM注意力热力图")
add_result_table(
    main_cell,
    ["模态", "主要关注区域", "结果分析"],
    [
        ["RGB", "上衣主体、肩部轮廓及腿部局部区域", "保留外观纹理信息，但弱光背景会产生干扰"],
        ["NIR", "上半身亮度结构与人体中心区域", "弱化颜色影响，主体响应更加连续"],
        ["TIR", "人体热辐射轮廓及躯干、腿部区域", "对光照不敏感，但局部纹理表达相对不足"],
    ],
    widths=[2.1, 6.0, 6.9],
)
add_body(
    main_cell,
    "综合结论：三个模态均能将主要响应集中于行人主体，但关注区域存在明显差异。RGB提供外观纹理，NIR补充低照度结构，TIR提供稳定的人体热轮廓，验证了三模态互补融合的必要性。当前热力图对应79.4% mAP模型，后续仍需使用80.5%最佳权重补充Baseline与IDEA01的并列对比。",
    bold_lead="综合结论：",
)

add_page_break(main_cell)
add_heading(main_cell, "6. IDEA01跨模态检索结果分析", 2)
add_body(
    main_cell,
    "为直观验证模型的跨模态检索能力，选取身份000258作为查询样本，将完整Top-10结果拆分为两组多图矩阵。每组均同时展示RGB、NIR和TIR三种查询模态；绿色边框表示身份匹配正确，红色边框表示误检。",
)
add_picture_grid(
    main_cell,
    [
        (ROOT / "remote_visuals" / "rank_rgb_1_5.png", "（a）RGB：Rank-1～5"),
        (ROOT / "remote_visuals" / "rank_rgb_6_10.png", "（b）RGB：Rank-6～10"),
        (ROOT / "remote_visuals" / "rank_nir_1_5.png", "（c）NIR：Rank-1～5"),
        (ROOT / "remote_visuals" / "rank_nir_6_10.png", "（d）NIR：Rank-6～10"),
        (ROOT / "remote_visuals" / "rank_tir_1_5.png", "（e）TIR：Rank-1～5"),
        (ROOT / "remote_visuals" / "rank_tir_6_10.png", "（f）TIR：Rank-6～10"),
    ],
    columns=2,
    picture_width=2.45,
)
add_body(main_cell, "图6  三模态查询的Top-10检索多图对比")
add_body(
    main_cell,
    "检索结果显示，TIR查询的Top-5样本均匹配正确，NIR查询同样具有较高稳定性；RGB查询在Rank-2和Rank-5出现误检。误检样本与目标在暗色服装、轮廓和背景亮度方面较为相似，说明模型已具备较好的跨模态身份关联能力，但在低照度RGB场景下仍容易受到外观相似目标干扰。",
)

add_page_break(main_cell)
add_heading(main_cell, "7. IDEA02：两阶段文本语义引导", 2)
add_body(
    main_cell,
    "研究动机：IDEA01增强了视觉表征能力，但RGB、NIR和TIR三种模态仍存在颜色、反射和热分布等语义差异。纯视觉特征在弱光、遮挡和模态退化条件下缺乏稳定的高层语义锚点，因此进一步引入文本先验辅助跨模态语义对齐。",
    bold_lead="研究动机：",
)
add_body(
    main_cell,
    "方法设计：首先利用视觉语言模型生成三模态描述，并加入可见光、近红外和热红外模态前缀，通过CLIP文本编码器离线得到512维文本特征。训练阶段采用跨模态文本融合模块（CMTF），在AAM融合特征之后通过分模态适配器和门控残差机制注入文本语义；推理阶段采用模态内语义引导模块（IMSG），在AAM融合前使用对应文本对各模态视觉特征进行小幅残差校正。",
    bold_lead="方法设计：",
)
add_picture(main_cell, ROOT / "idea02_architecture.png", 5.75, "图7  IDEA02两阶段文本语义引导架构")

add_heading(main_cell, "8. IDEA02当前进展与阶段性结果", 2)
add_bullet(main_cell, "已完成RGBNT201、RGBNT100和MSVR310三模态文本描述整理，并完成CLIP文本特征离线预编码。")
add_bullet(main_cell, "已实现模态感知文本预处理、训练阶段CMTF、推理阶段IMSG以及文本特征的数据加载与模型传递流程。")
add_bullet(main_cell, "已修复验证集文本未加载、推理循环未传入文本特征以及序列维度不匹配等问题，完整训练与推理流程已经跑通。")
add_result_table(
    main_cell,
    ["实验", "mAP", "Rank-1", "当前结论"],
    [
        ["5 Epoch快速验证", "66.8%", "71.8%", "验证完整流程可运行"],
        ["60 Epoch实验阶段最佳", "75.5%", "78.2%", "日志运行至第48轮"],
        ["IDEA01当前最佳", "80.5%", "84.6%", "文本方法尚未超过视觉底座"],
    ],
    widths=[5.3, 2.2, 2.2, 5.3],
)
add_body(
    main_cell,
    "现阶段IDEA02尚未超过IDEA01最佳模型，表明文本描述噪声、融合位置和引导强度会影响身份判别特征。该部分已完成方法实现与初步验证，后续将重点优化文本筛选和训练策略，不能将预估指标作为已完成结果。",
)

add_page_break(main_cell)
add_heading(main_cell, "三、目前存在的主要问题", 1)
add_bullet(main_cell, "不同实验使用的随机种子、学习率调度和训练设置尚未完全统一，需要重新建立严格的同协议Baseline与消融实验。")
add_bullet(main_cell, "IDEA01存在专家坍塌，需要分析RGB、NIR和TIR各模态的尺度偏好，并尝试温度退火、Top-K路由和均衡约束。")
add_bullet(main_cell, "IDEA01现有部分可视化基于79.4% mAP模型，需要使用80.5%最佳权重补齐t-SNE、EigenCAM和Top-K检索结果。")
add_bullet(main_cell, "IDEA02文本质量存在波动，文本特征与视觉特征的融合位置、权重和维度对齐方式仍需优化。")
add_bullet(main_cell, "IDEA02尚缺少文本引导前后的专属可视化及完整消融实验。")

add_heading(main_cell, "四、后期拟完成的工作", 1)
add_result_table(
    main_cell,
    ["阶段", "主要任务", "预期成果"],
    [
        ["第一阶段", "统一Baseline、IDEA01和IDEA02训练协议；复现实验并核验日志", "形成公平、可重复的主结果表"],
        ["第二阶段", "完成单尺度/双尺度/三尺度、固定融合/MoE、路由与损失消融", "明确IDEA01各模块贡献"],
        ["第三阶段", "优化专家路由与分模态权重分析，补齐最佳模型可视化", "解释动态尺度选择机制"],
        ["第四阶段", "在IDEA01最佳模型上优化文本筛选、融合位置和引导强度", "验证IDEA02能否进一步提升性能"],
        ["第五阶段", "补充RGBNT100、MSVR310实验，整理图表并撰写论文", "完成学位论文和成果投稿材料"],
    ],
    widths=[2.2, 8.1, 4.7],
)
add_body(
    main_cell,
    "总体而言，本课题已完成基础框架复现、IDEA01核心方法设计与主要实验，并完成IDEA02的代码实现和初步验证。下一阶段将以统一实验协议、完善消融分析和优化文本语义引导为重点，逐步形成完整、可信的论文实验体系。",
)

# Remove the original fixed height from the main row and preserve signature sections.
for row in table.rows:
    if row is main_row:
        allow_row_split(row)

# Normalize the original title and notes fonts without changing their wording.
for p in doc.paragraphs:
    for run in p.runs:
        if p.text.strip() == "湖南大学研究生中期考核表":
            set_run_font(run, size=16, bold=True, font="黑体")
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        else:
            set_run_font(run, size=9, font="宋体")

doc.core_properties.title = "研究生中期考核表——基于MambaPro的三模态行人重识别研究"
doc.core_properties.subject = "MambaPro Baseline、IDEA01多尺度MoE、IDEA02文本语义引导"
doc.core_properties.author = "沈沛"

doc.save(str(OUTPUT))
print(OUTPUT)
