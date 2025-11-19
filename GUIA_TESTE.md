# 🧪 Guia Completo de Teste e Uso - WorkFlow

Este documento fornece um passo a passo detalhado para testar e utilizar a plataforma WorkFlow.

## 📋 Índice

1. [Pré-requisitos](#pré-requisitos)
2. [Instalação e Configuração](#instalação-e-configuração)
3. [Testando a API](#testando-a-api)
4. [Testando a Plataforma Web](#testando-a-plataforma-web)
5. [Testando o Aplicativo Mobile](#testando-o-aplicativo-mobile)
6. [Cenários de Teste Completos](#cenários-de-teste-completos)
7. [Verificação de Funcionalidades](#verificação-de-funcionalidades)
8. [Troubleshooting](#troubleshooting)

---

## 🔧 Pré-requisitos

### Opção 1: Docker (Recomendado)
- Docker instalado
- Docker Compose instalado
- Navegador web (Chrome, Firefox, Edge)
- Expo Go instalado no celular (para testar mobile)

### Opção 2: Execução Local
- Node.js 18+ instalado
- PostgreSQL instalado e rodando
- npm ou yarn
- Expo CLI instalado
- Navegador web
- Expo Go no celular

---

## 🚀 Instalação e Configuração

### Passo 1: Clonar/Preparar o Projeto

```bash
# Se ainda não tiver o projeto
cd /home/rafael/Workspace/fiap
```

### Passo 2: Executar com Docker (Recomendado)

```bash
# 1. Configurar variáveis de ambiente (opcional)
cp .env.example .env

# 2. Iniciar todos os serviços
docker compose up -d

# 3. Aguardar inicialização (30-60 segundos)
# Verificar logs
docker compose logs -f

# 4. Verificar status dos serviços
docker compose ps
```

**Resultado esperado:**
- ✅ Todos os 3 serviços devem estar "Up" (postgres, api, web)
- ✅ Sem erros nos logs

### Passo 3: Verificar Acessibilidade dos Serviços

```bash
# Testar API
curl http://localhost:3001/health

# Resposta esperada:
# {"status":"ok","database":"connected","timestamp":"..."}

# Testar Web (no navegador)
# Abrir: http://localhost:3000
```

---

## 🔌 Testando a API

### Passo 1: Verificar Health Check

```bash
curl http://localhost:3001/health
```

**Resultado esperado:**
```json
{
  "status": "ok",
  "database": "connected",
  "timestamp": "2024-..."
}
```

### Passo 2: Testar Login com Usuário Padrão

```bash
curl -X POST http://localhost:3001/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "maria@example.com",
    "password": "123456"
  }'
```

**Resultado esperado:**
```json
{
  "id": 1,
  "name": "Maria Silva",
  "email": "maria@example.com",
  "phone": "(11) 99999-9999",
  "experience": "15 anos de experiência...",
  "skills": "Gestão, Organização..."
}
```

### Passo 3: Listar Oportunidades

```bash
curl http://localhost:3001/opportunities
```

**Resultado esperado:** Lista com 5 oportunidades de emprego

### Passo 4: Criar Nova Conta

```bash
curl -X POST http://localhost:3001/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Silva",
    "email": "joao@example.com",
    "password": "123456"
  }'
```

**Resultado esperado:** Objeto do usuário criado (sem senha)

---

## 🌐 Testando a Plataforma Web

### Passo 1: Acessar a Plataforma

1. Abra o navegador
2. Acesse: `http://localhost:3000`
3. Você verá a tela de login

### Passo 2: Fazer Login

1. **Email:** `maria@example.com`
2. **Senha:** `123456`
3. Clique em "Entrar"

**Resultado esperado:**
- Redirecionamento para o Dashboard
- Mensagem: "Olá, Maria Silva! 👋"
- Cards com estatísticas

### Passo 3: Explorar o Dashboard

**Verificar:**
- ✅ Nome do usuário aparece corretamente
- ✅ Cards de estatísticas mostram números
- ✅ Barra de progresso visível
- ✅ Navegação superior funcional

### Passo 4: Visualizar Oportunidades

1. Clique na aba "Oportunidades" no menu superior
2. Verifique a lista de vagas

**Resultado esperado:**
- ✅ Grid com 5 oportunidades
- ✅ Cada card mostra: título, empresa, localização, tipo, salário
- ✅ Cards são clicáveis

### Passo 5: Ver Detalhes de uma Oportunidade

1. Clique em qualquer card de oportunidade
2. Modal abre com detalhes completos

**Verificar:**
- ✅ Título e empresa
- ✅ Localização, tipo, salário
- ✅ Descrição completa
- ✅ Requisitos
- ✅ Botão "Candidatar-se" visível

### Passo 6: Candidatar-se a uma Vaga

1. No modal de detalhes, clique em "Candidatar-se"
2. Aguarde confirmação

**Resultado esperado:**
- ✅ Mensagem de sucesso
- ✅ Modal fecha
- ✅ Estatísticas atualizam (número de candidaturas aumenta)

### Passo 7: Editar Perfil

1. Clique na aba "Perfil"
2. Edite algum campo (ex: telefone)
3. Clique em "Salvar Alterações"

**Resultado esperado:**
- ✅ Mensagem de sucesso
- ✅ Dados atualizados
- ✅ Alterações persistem após refresh

### Passo 8: Verificar Sincronização

1. Faça uma candidatura na web
2. Volte ao Dashboard
3. Verifique se o número de candidaturas aumentou

**Resultado esperado:**
- ✅ Estatísticas atualizadas
- ✅ Dados sincronizados

---

## 📱 Testando o Aplicativo Mobile

### Passo 1: Preparar o Ambiente

```bash
# Se estiver usando Docker, a API já está rodando
# Se estiver executando localmente:
cd mobile
npm install
```

### Passo 2: Iniciar o Expo

```bash
cd mobile
npx expo start
```

**Opções:**
- Pressione `a` para Android Emulator
- Pressione `i` para iOS Simulator
- Escaneie QR code com Expo Go no celular

### Passo 3: Configurar URL da API (se necessário)

Se estiver testando no dispositivo físico:

1. Descubra seu IP local:
   ```bash
   # Linux/Mac
   ip addr show | grep "inet "
   
   # Windows
   ipconfig
   ```

2. Edite `mobile/src/services/api.js`:
   ```javascript
   const API_URL = __DEV__ 
     ? 'http://SEU_IP:3001'  // Ex: http://192.168.1.100:3001
     : 'https://api-workflow.herokuapp.com';
   ```

### Passo 4: Testar Login no App

1. Abra o app no celular/emulador
2. Tela de login aparece
3. Digite:
   - **Email:** `maria@example.com`
   - **Senha:** `123456`
4. Toque em "Entrar"

**Resultado esperado:**
- ✅ Navegação para tela inicial
- ✅ Mensagem: "Olá, Maria Silva! 👋"

### Passo 5: Explorar a Tela Inicial

**Verificar:**
- ✅ Cards com estatísticas (3 cards)
- ✅ Botão "Ver Oportunidades"
- ✅ Botão "Ver Dashboard"
- ✅ Pull-to-refresh funciona

### Passo 6: Visualizar Oportunidades

1. Toque na aba "Vagas" (inferior)
2. Ou toque em "Ver Oportunidades" na tela inicial

**Verificar:**
- ✅ Lista de oportunidades
- ✅ Cada item mostra: título, empresa, localização, tipo, salário
- ✅ Pull-to-refresh funciona
- ✅ Itens são clicáveis

### Passo 7: Ver Detalhes e Candidatar-se

1. Toque em uma oportunidade
2. Tela de detalhes abre

**Verificar:**
- ✅ Informações completas da vaga
- ✅ Botão "Candidatar-se" visível
- ✅ Botão volta para lista

3. Toque em "Candidatar-se"

**Resultado esperado:**
- ✅ Mensagem de sucesso
- ✅ Botão muda para "Candidatura Enviada ✓"

### Passo 8: Editar Perfil

1. Toque na aba "Perfil"
2. Edite algum campo
3. Toque em "Salvar Alterações"

**Resultado esperado:**
- ✅ Mensagem de sucesso
- ✅ Dados atualizados

### Passo 9: Verificar Dashboard

1. Toque na aba "Dashboard"
2. Verifique estatísticas

**Verificar:**
- ✅ 5 cards com números
- ✅ Barra de progresso
- ✅ Pull-to-refresh funciona

---

## 🎯 Cenários de Teste Completos

### Cenário 1: Fluxo Completo de Candidatura

**Objetivo:** Testar todo o processo de candidatura

1. **Web:**
   - Login → Dashboard → Oportunidades
   - Candidatar-se a 2 vagas
   - Verificar Dashboard (deve mostrar 2 candidaturas)

2. **Mobile:**
   - Login → Oportunidades
   - Candidatar-se a 1 vaga
   - Verificar Dashboard (deve mostrar 3 candidaturas no total)

3. **Verificar Sincronização:**
   - Voltar na web
   - Atualizar página
   - Dashboard deve mostrar 3 candidaturas

**✅ Sucesso:** Dados sincronizados entre plataformas

### Cenário 2: Atualização de Perfil

**Objetivo:** Testar sincronização de perfil

1. **Mobile:**
   - Editar telefone no perfil
   - Salvar

2. **Web:**
   - Abrir perfil
   - Verificar se telefone foi atualizado

**✅ Sucesso:** Perfil sincronizado

### Cenário 3: Criar Nova Conta

**Objetivo:** Testar registro de novo usuário

1. **Web ou Mobile:**
   - Clicar em "Criar conta"
   - Preencher: Nome, Email, Senha
   - Criar conta

2. **Verificar:**
   - Login automático
   - Dashboard aparece
   - Perfil vazio (pode ser editado)

**✅ Sucesso:** Conta criada e usuário logado

### Cenário 4: Múltiplas Candidaturas

**Objetivo:** Testar gestão de múltiplas candidaturas

1. Candidatar-se a todas as 5 vagas disponíveis
2. Verificar Dashboard:
   - Total de candidaturas: 5
   - Pendentes: 5
   - Aprovadas: 0
   - Recusadas: 0

**✅ Sucesso:** Todas as candidaturas registradas

---

## ✅ Verificação de Funcionalidades

### Checklist de Funcionalidades

#### Autenticação
- [ ] Login funciona
- [ ] Registro funciona
- [ ] Logout funciona
- [ ] Sessão persiste após fechar app/navegador

#### Oportunidades
- [ ] Lista de oportunidades carrega
- [ ] Detalhes da vaga exibem corretamente
- [ ] Candidatura funciona
- [ ] Não permite candidatura duplicada

#### Perfil
- [ ] Visualização de perfil
- [ ] Edição de perfil funciona
- [ ] Dados persistem após salvar
- [ ] Sincronização entre plataformas

#### Dashboard
- [ ] Estatísticas corretas
- [ ] Gráficos/indicadores visíveis
- [ ] Atualização em tempo real
- [ ] Pull-to-refresh funciona

#### Sincronização
- [ ] Dados sincronizam entre web e mobile
- [ ] Candidaturas aparecem em ambas plataformas
- [ ] Perfil sincronizado
- [ ] Estatísticas consistentes

#### Acessibilidade
- [ ] Navegação por teclado (web)
- [ ] Labels descritivos (mobile)
- [ ] Contraste adequado
- [ ] Foco visível (web)

---

## 🔍 Troubleshooting

### Problema: API não responde

**Sintomas:**
- Erro 500 ou timeout
- Health check falha

**Soluções:**
```bash
# Verificar se API está rodando
docker compose ps api

# Ver logs
docker compose logs api

# Reiniciar API
docker compose restart api
```

### Problema: Banco de dados não conecta

**Sintomas:**
- Health check retorna "disconnected"
- Erro 503

**Soluções:**
```bash
# Verificar PostgreSQL
docker compose ps postgres

# Ver logs do banco
docker compose logs postgres

# Verificar conexão
docker compose exec postgres psql -U postgres -d workflow -c "SELECT 1;"
```

### Problema: Web não carrega

**Sintomas:**
- Página em branco
- Erro 502

**Soluções:**
```bash
# Verificar se web está rodando
docker compose ps web

# Ver logs
docker compose logs web

# Reconstruir
docker compose up -d --build web
```

### Problema: Mobile não conecta à API

**Sintomas:**
- Erro de conexão
- Timeout

**Soluções:**
1. Verificar se API está acessível:
   ```bash
   curl http://localhost:3001/health
   ```

2. Se estiver no dispositivo físico:
   - Use IP local em vez de localhost
   - Verifique firewall
   - Verifique se está na mesma rede

3. Editar `mobile/src/services/api.js`:
   ```javascript
   const API_URL = 'http://SEU_IP:3001';
   ```

### Problema: Dados não sincronizam

**Sintomas:**
- Alterações em uma plataforma não aparecem na outra

**Soluções:**
1. Fazer refresh manual:
   - Web: F5 ou atualizar página
   - Mobile: Pull-to-refresh

2. Verificar se ambas estão usando a mesma API:
   - Web: `http://localhost:3001`
   - Mobile: `http://SEU_IP:3001` (mesmo servidor)

3. Limpar cache:
   - Web: Ctrl+Shift+Delete (limpar cache)
   - Mobile: Reinstalar app ou limpar dados

### Problema: Erro ao criar candidatura

**Sintomas:**
- Mensagem de erro ao candidatar-se

**Soluções:**
1. Verificar se está logado
2. Verificar se já não se candidatou antes
3. Verificar logs da API:
   ```bash
   docker compose logs api | tail -20
   ```

---

## 📊 Métricas de Sucesso

Após completar todos os testes, você deve ter:

- ✅ **5 oportunidades** disponíveis
- ✅ **1 usuário padrão** (maria@example.com)
- ✅ **Candidaturas funcionando** em ambas plataformas
- ✅ **Perfil editável** e sincronizado
- ✅ **Dashboard** mostrando estatísticas corretas
- ✅ **Sincronização** funcionando entre web e mobile

---

## 🎓 Próximos Passos

Após testar todas as funcionalidades:

1. **Explorar funcionalidades avançadas:**
   - Criar múltiplas contas
   - Testar diferentes tipos de oportunidades
   - Verificar comportamento com muitos dados

2. **Testar acessibilidade:**
   - Usar leitor de tela
   - Navegar apenas com teclado
   - Verificar contraste

3. **Testar performance:**
   - Tempo de carregamento
   - Responsividade
   - Uso de memória

4. **Documentar bugs encontrados:**
   - Anotar problemas
   - Tirar screenshots
   - Reportar issues

---

## 📞 Suporte

Se encontrar problemas não listados aqui:

1. Verifique os logs:
   ```bash
   docker compose logs -f
   ```

2. Verifique a documentação:
   - `README.md` - Visão geral
   - `DOCKER.md` - Guia Docker
   - `INSTALACAO.md` - Instalação detalhada

3. Verifique o código:
   - `api/README.md` - Documentação da API
   - `TESTE_SINCRONIZACAO.md` - Testes de sincronização

---

**Boa sorte com os testes! 🚀**

