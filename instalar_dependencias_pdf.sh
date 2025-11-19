#!/bin/bash
# Script para instalar dependências necessárias para gerar PDF

echo "📦 Instalando dependências para geração de PDF..."
echo ""

# Verificar se pip3 está instalado
if ! command -v pip3 &> /dev/null; then
    echo "⚠️  pip3 não encontrado. Instalando..."
    sudo apt-get update -qq
    sudo apt-get install -y python3-pip
fi

# Instalar bibliotecas Python
echo "📚 Instalando bibliotecas Python..."
pip3 install --user markdown weasyprint

# Instalar dependências do sistema para WeasyPrint
echo "🔧 Instalando dependências do sistema..."
sudo apt-get install -y python3-cffi python3-brotli libpango-1.0-0 libpangoft2-1.0-0 2>/dev/null || echo "⚠️  Algumas dependências podem precisar de instalação manual"

echo ""
echo "✅ Instalação concluída!"
echo ""
echo "📄 Para gerar o PDF, execute:"
echo "   python3 gerar_pdf.py"
echo ""

