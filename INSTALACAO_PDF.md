# 📄 Guia de Instalação - Geração de PDF

Este guia explica como instalar as ferramentas necessárias para gerar PDF a partir do arquivo Markdown.

## Opção 1: Usando Python (Recomendado - Mais Simples)

### Passo 1: Instalar dependências Python

```bash
# Instalar pip3 se não tiver
sudo apt-get update
sudo apt-get install -y python3-pip

# Instalar bibliotecas Python
pip3 install markdown weasyprint
```

### Passo 2: Instalar dependências do sistema para WeasyPrint (se necessário)

```bash
sudo apt-get install -y python3-cffi python3-brotli libpango-1.0-0 libpangoft2-1.0-0
```

### Passo 3: Gerar PDF

```bash
python3 gerar_pdf.py
```

O arquivo `DOCUMENTACAO_COMPLETA.pdf` será gerado no diretório atual.

---

## Opção 2: Usando Pandoc (Alternativa)

### Passo 1: Instalar Pandoc e LaTeX

```bash
sudo apt-get update
sudo apt-get install -y pandoc texlive-latex-base texlive-fonts-recommended texlive-latex-extra
```

### Passo 2: Gerar PDF

```bash
pandoc DOCUMENTACAO_COMPLETA.md -o DOCUMENTACAO_COMPLETA.pdf \
  --pdf-engine=pdflatex \
  --variable=geometry:margin=2cm \
  --variable=fontsize:11pt \
  --toc \
  --highlight-style=tango
```

---

## Opção 3: Usando Navegador (Mais Simples - Sem Instalação)

### Passo 1: Converter Markdown para HTML

```bash
# Instalar apenas markdown (mais leve)
pip3 install markdown

# Criar script simples
python3 -c "
import markdown
with open('DOCUMENTACAO_COMPLETA.md', 'r', encoding='utf-8') as f:
    md = markdown.Markdown(extensions=['extra', 'codehilite', 'tables'])
    html = md.convert(f.read())
    with open('DOCUMENTACAO_COMPLETA.html', 'w', encoding='utf-8') as out:
        out.write(f'<!DOCTYPE html><html><head><meta charset=\"UTF-8\"><title>Documentação</title></head><body>{html}</body></html>')
"
```

### Passo 2: Abrir no Navegador e Salvar como PDF

1. Abra o arquivo `DOCUMENTACAO_COMPLETA.html` no navegador
2. Pressione `Ctrl+P` (ou Cmd+P no Mac)
3. Escolha "Salvar como PDF"
4. Configure margens e opções conforme necessário
5. Salve o arquivo

---

## Verificação Rápida

Para verificar se tudo está instalado:

```bash
# Verificar Python
python3 --version

# Verificar pip
pip3 --version

# Verificar bibliotecas Python
pip3 list | grep -E "(markdown|weasyprint)"

# Verificar Pandoc (se instalado)
pandoc --version
```

---

## Troubleshooting

### Erro: "pip3: command not found"
```bash
sudo apt-get install -y python3-pip
```

### Erro: "Permission denied" ao instalar com pip
```bash
# Use --user para instalar apenas para o usuário atual
pip3 install --user markdown weasyprint
```

### Erro do WeasyPrint relacionado a fontes
```bash
sudo apt-get install -y libpango-1.0-0 libpangoft2-1.0-0
```

### Erro do Pandoc relacionado a LaTeX
```bash
sudo apt-get install -y texlive-latex-extra texlive-fonts-extra
```

---

## Recomendação

**Para usuários iniciantes**: Use a Opção 3 (Navegador) - é a mais simples e não requer instalação de muitas dependências.

**Para usuários avançados**: Use a Opção 1 (Python) - gera PDFs de alta qualidade automaticamente.

**Para usuários que já têm LaTeX**: Use a Opção 2 (Pandoc) - oferece mais controle sobre a formatação.

