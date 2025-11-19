#!/usr/bin/env python3
"""
Script para converter DOCUMENTACAO_COMPLETA.md para PDF
"""

import sys
import os

def check_dependencies():
    """Verifica se as dependências estão instaladas"""
    missing = []
    
    try:
        import markdown
    except ImportError:
        missing.append("markdown")
    
    try:
        from weasyprint import HTML
    except ImportError:
        missing.append("weasyprint")
    
    return missing

def install_instructions(missing):
    """Retorna instruções de instalação"""
    instructions = []
    
    if "markdown" in missing:
        instructions.append("pip3 install markdown")
    
    if "weasyprint" in missing:
        instructions.append("pip3 install weasyprint")
        instructions.append("# Nota: weasyprint pode precisar de dependências do sistema:")
        instructions.append("# sudo apt-get install python3-cffi python3-brotli libpango-1.0-0 libpangoft2-1.0-0")
    
    return instructions

def convert_markdown_to_pdf(md_file, pdf_file):
    """Converte arquivo Markdown para PDF"""
    try:
        import markdown
        from weasyprint import HTML, CSS
        from weasyprint.text.fonts import FontConfiguration
    except ImportError as e:
        print(f"❌ Erro: Dependência não encontrada: {e}")
        print("\n📦 Para instalar as dependências, execute:")
        print("   pip3 install markdown weasyprint")
        print("\n💡 Ou use o método alternativo (ver abaixo)")
        return False
    
    # Ler arquivo Markdown
    try:
        with open(md_file, 'r', encoding='utf-8') as f:
            md_content = f.read()
    except FileNotFoundError:
        print(f"❌ Erro: Arquivo não encontrado: {md_file}")
        return False
    
    # Converter Markdown para HTML
    md = markdown.Markdown(extensions=['extra', 'codehilite', 'tables'])
    html_content = md.convert(md_content)
    
    # Adicionar estilos CSS
    css_styles = """
    <style>
        @page {
            size: A4;
            margin: 2cm;
        }
        body {
            font-family: 'DejaVu Sans', Arial, sans-serif;
            font-size: 11pt;
            line-height: 1.6;
            color: #333;
        }
        h1 {
            font-size: 24pt;
            color: #2563eb;
            border-bottom: 3px solid #2563eb;
            padding-bottom: 10px;
            margin-top: 30px;
            page-break-after: avoid;
        }
        h2 {
            font-size: 20pt;
            color: #1e40af;
            margin-top: 25px;
            page-break-after: avoid;
        }
        h3 {
            font-size: 16pt;
            color: #1e3a8a;
            margin-top: 20px;
            page-break-after: avoid;
        }
        h4 {
            font-size: 14pt;
            color: #1e3a8a;
            margin-top: 15px;
        }
        p {
            margin: 10px 0;
            text-align: justify;
        }
        code {
            background-color: #f3f4f6;
            padding: 2px 6px;
            border-radius: 3px;
            font-family: 'Courier New', monospace;
            font-size: 10pt;
        }
        pre {
            background-color: #f3f4f6;
            padding: 15px;
            border-radius: 5px;
            overflow-x: auto;
            page-break-inside: avoid;
        }
        pre code {
            background-color: transparent;
            padding: 0;
        }
        table {
            border-collapse: collapse;
            width: 100%;
            margin: 15px 0;
            page-break-inside: avoid;
        }
        th, td {
            border: 1px solid #ddd;
            padding: 8px;
            text-align: left;
        }
        th {
            background-color: #2563eb;
            color: white;
            font-weight: bold;
        }
        tr:nth-child(even) {
            background-color: #f9fafb;
        }
        ul, ol {
            margin: 10px 0;
            padding-left: 30px;
        }
        li {
            margin: 5px 0;
        }
        blockquote {
            border-left: 4px solid #2563eb;
            padding-left: 15px;
            margin: 15px 0;
            color: #666;
            font-style: italic;
        }
        hr {
            border: none;
            border-top: 2px solid #e5e7eb;
            margin: 30px 0;
        }
        .toc {
            background-color: #f9fafb;
            padding: 20px;
            margin: 20px 0;
            border-radius: 5px;
        }
    </style>
    """
    
    # HTML completo
    full_html = f"""
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <title>WorkFlow - Documentação Completa</title>
        {css_styles}
    </head>
    <body>
        {html_content}
    </body>
    </html>
    """
    
    # Converter HTML para PDF
    try:
        print(f"📄 Convertendo {md_file} para PDF...")
        HTML(string=full_html).write_pdf(pdf_file)
        print(f"✅ PDF gerado com sucesso: {pdf_file}")
        return True
    except Exception as e:
        print(f"❌ Erro ao gerar PDF: {e}")
        return False

def main():
    md_file = "DOCUMENTACAO_COMPLETA.md"
    pdf_file = "DOCUMENTACAO_COMPLETA.pdf"
    
    # Verificar se arquivo existe
    if not os.path.exists(md_file):
        print(f"❌ Arquivo não encontrado: {md_file}")
        sys.exit(1)
    
    # Verificar dependências
    missing = check_dependencies()
    if missing:
        print("⚠️  Dependências faltando:")
        for dep in missing:
            print(f"   - {dep}")
        print("\n📦 Para instalar, execute:")
        instructions = install_instructions(missing)
        for inst in instructions:
            print(f"   {inst}")
        print("\n💡 Alternativa: Use o método com pandoc (ver INSTALACAO_PDF.md)")
        sys.exit(1)
    
    # Converter
    success = convert_markdown_to_pdf(md_file, pdf_file)
    if not success:
        sys.exit(1)

if __name__ == "__main__":
    main()

