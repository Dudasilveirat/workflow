# 📄 Como Gerar PDF da Documentação

## Método Rápido (Recomendado)

### 1. Instalar dependências

Execute o script de instalação:

```bash
./instalar_dependencias_pdf.sh
```

**Nota**: Este script requer permissões de sudo. Se preferir instalar manualmente, veja a seção "Instalação Manual" abaixo.

### 2. Gerar PDF

```bash
python3 gerar_pdf.py
```

O arquivo `DOCUMENTACAO_COMPLETA.pdf` será criado no diretório atual.

---

## Instalação Manual

Se preferir instalar manualmente:

```bash
# 1. Instalar pip3 (se não tiver)
sudo apt-get update
sudo apt-get install -y python3-pip

# 2. Instalar bibliotecas Python
pip3 install --user markdown weasyprint

# 3. Instalar dependências do sistema
sudo apt-get install -y python3-cffi python3-brotli libpango-1.0-0 libpangoft2-1.0-0
```

---

## Método Alternativo (Sem Instalação)

Se não quiser instalar nada, você pode:

1. Abrir o arquivo `DOCUMENTACAO_COMPLETA.md` em um editor que suporte exportação para PDF (como VS Code com extensão)
2. Ou usar um serviço online como:
   - https://www.markdowntopdf.com/
   - https://dillinger.io/ (com exportação para PDF)

---

## Verificação

Para verificar se tudo está funcionando:

```bash
# Verificar Python
python3 --version

# Verificar bibliotecas
python3 -c "import markdown; import weasyprint; print('✅ Tudo OK!')"
```

---

## Problemas?

Consulte o arquivo `INSTALACAO_PDF.md` para mais detalhes e troubleshooting.

