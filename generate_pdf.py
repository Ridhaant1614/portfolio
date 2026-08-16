import os
import re
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.enums import TA_CENTER, TA_LEFT

def markdown_to_pdf(input_md, output_pdf):
    doc = SimpleDocTemplate(
        output_pdf, pagesize=A4,
        rightMargin=50, leftMargin=50,
        topMargin=50, bottomMargin=50
    )
    
    styles = getSampleStyleSheet()
    
    # Custom ATS-friendly styles
    styles.add(ParagraphStyle(
        name='ResumeTitle', fontSize=20, leading=24, alignment=TA_CENTER, 
        spaceAfter=6, fontName='Helvetica-Bold'
    ))
    styles.add(ParagraphStyle(
        name='ResumeContact', fontSize=10, leading=14, alignment=TA_CENTER, 
        spaceAfter=15, fontName='Helvetica'
    ))
    styles.add(ParagraphStyle(
        name='ResumeHeading2', fontSize=12, leading=16, spaceBefore=15, 
        spaceAfter=5, fontName='Helvetica-Bold', textTransform='uppercase',
        borderPadding=0, borderBottomWidth=1, borderColor='#000000'
    ))
    styles.add(ParagraphStyle(
        name='ResumeBodyText', fontSize=10, leading=14, alignment=TA_LEFT, 
        fontName='Helvetica'
    ))
    styles.add(ParagraphStyle(
        name='ResumeJobTitle', fontSize=10, leading=14, alignment=TA_LEFT, 
        fontName='Helvetica-Bold', spaceBefore=8
    ))
    styles.add(ParagraphStyle(
        name='ResumeJobMeta', fontSize=10, leading=14, alignment=TA_LEFT, 
        fontName='Helvetica-Oblique', spaceAfter=4
    ))
    styles.add(ParagraphStyle(
        name='ResumeBullet', fontSize=10, leading=14, leftIndent=15, 
        bulletIndent=5, spaceAfter=3, fontName='Helvetica'
    ))
    
    story = []
    
    with open(input_md, 'r', encoding='utf-8') as f:
        lines = f.readlines()
        
    for i, line in enumerate(lines):
        line = line.strip()
        if not line:
            continue
            
        # Parse basic markdown
        line = re.sub(r'\*\*(.*?)\*\*', r'<b>\1</b>', line)
        line = re.sub(r'`(.*?)`', r'<font name="Courier">\1</font>', line)
        
        # Link parser: [text](url) -> url or text
        # For ATS, we just keep the text or add the URL
        line = re.sub(r'\[(.*?)\]\((.*?)\)', r'<a href="\2" color="blue">\1</a>', line)
        
        if line.startswith('# '):
            story.append(Paragraph(line[2:], styles['ResumeTitle']))
        elif i == 1 or i == 2:
            # Lines immediately following title are contact info
            story.append(Paragraph(line, styles['ResumeContact']))
        elif line.startswith('## '):
            story.append(Spacer(1, 8))
            story.append(Paragraph(line[3:].upper(), styles['ResumeHeading2']))
            # Add a visual line by adding a tiny paragraph with a bottom border?
            # ReportLab doesn't support borderBottom in standard Paragraph easily without Flowables,
            # so we rely on uppercase bold as standard ATS heading.
        elif line.startswith('- **'):
            # This is a skills bullet or achievement
            story.append(Paragraph(line[2:], styles['ResumeBullet'], bulletText='•'))
        elif line.startswith('- '):
            story.append(Paragraph(line[2:], styles['ResumeBullet'], bulletText='•'))
        elif line.startswith('**'):
            # This is a Job Title/Project Title
            story.append(Paragraph(line, styles['ResumeJobTitle']))
        elif line.startswith('*') and line.endswith('*'):
            # This is a Job Meta/Date
            story.append(Paragraph(line[1:-1], styles['ResumeJobMeta']))
        else:
            story.append(Paragraph(line, styles['ResumeBodyText']))
            
    doc.build(story)

if __name__ == '__main__':
    md_file = 'ats_resume.md'
    pdf_file = 'Ridhaant_Thackur_Master_Resume.pdf'
    markdown_to_pdf(md_file, pdf_file)
    print("PDF generation complete.")
