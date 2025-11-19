# WorkFlow - Documentação Completa da Aplicação

**Plataforma de Recolocação Profissional**


**Data**: 19/11/2024  
**Repositório no github**: [https://github.com/Dudasilveirat/workflow](https://github.com/Dudasilveirat/workflow) 

**Autores**: 

- Eduarda Teixeira da Silveira - RM:556287
- Antônio de Oliveira Gabriel - RM:556218
- Arthur Diniz Teixeira - RM:551516



---

## Índice

1. [Visão Geral do Projeto](#1-visão-geral-do-projeto)
2. [Arquitetura da Solução](#2-arquitetura-da-solução)
3. [Persona e Necessidades](#3-persona-e-necessidades)
4. [Tecnologias Utilizadas](#4-tecnologias-utilizadas)
5. [Estrutura do Projeto](#5-estrutura-do-projeto)
6. [API Backend](#6-api-backend)
7. [Plataforma Web](#7-plataforma-web)
8. [Aplicativo Mobile](#8-aplicativo-mobile)
9. [Banco de Dados](#9-banco-de-dados)
10. [Docker e Containerização](#10-docker-e-containerização)
11. [Instalação e Configuração](#11-instalação-e-configuração)
12. [Funcionalidades](#12-funcionalidades)
13. [Acessibilidade](#13-acessibilidade)
14. [Sincronização de Dados](#14-sincronização-de-dados)
15. [Guia de Testes](#15-guia-de-testes)
16. [Troubleshooting](#16-troubleshooting)
17. [Justificativas Técnicas](#17-justificativas-técnicas)

---

## 1. Visão Geral do Projeto

### 1.1 Sobre o WorkFlow

O WorkFlow é uma solução digital completa desenvolvida para auxiliar profissionais em processo de recolocação no mercado de trabalho. A plataforma oferece uma experiência integrada através de aplicativo mobile e plataforma web, permitindo que usuários gerenciem suas candidaturas, visualizem oportunidades e acompanhem seu progresso profissional.

### 1.2 Objetivo

Facilitar a vida de profissionais em busca de recolocação, oferecendo:
- Interface intuitiva e acessível
- Sincronização entre dispositivos
- Dashboard com métricas de progresso
- Gestão centralizada de candidaturas
- Visualização de oportunidades de emprego

### 1.3 Tema: O Futuro do Trabalho

A solução aborda o tema "O Futuro do Trabalho" através de:
- Tecnologia como facilitadora de processos
- Flexibilidade de uso (mobile e web)
- Acessibilidade digital para diferentes níveis de conhecimento
- Dados e insights para tomada de decisão
- Adaptação ao novo mercado de trabalho

---

## 2. Arquitetura da Solução

### 2.1 Arquitetura Geral

A aplicação segue uma arquitetura de três camadas:

```
┌─────────────────┐     ┌─────────────────┐
│   Mobile App    │     │   Web Platform  │
│  (React Native) │     │    (Next.js)    │
└────────┬────────┘     └────────┬────────┘
         │                       │
         └───────────┬───────────┘
                     │
            ┌────────▼────────┐
            │   API Backend   │
            │  (Node.js/Express)│
            └────────┬────────┘
                     │
            ┌────────▼────────┐
            │   PostgreSQL    │
            │   (Database)    │
            └─────────────────┘
```

### 2.2 Componentes Principais

1. **Frontend Mobile**: Aplicativo React Native com Expo
2. **Frontend Web**: Plataforma Next.js com Tailwind CSS
3. **Backend API**: Servidor Express.js com PostgreSQL
4. **Banco de Dados**: PostgreSQL com schema relacional

### 2.3 Comunicação entre Componentes

- **Protocolo**: HTTP/HTTPS
- **Formato de Dados**: JSON
- **Autenticação**: Baseada em sessão (email/senha)
- **Sincronização**: Tempo real através da API centralizada

---

## 3. Persona e Necessidades

### 3.1 Persona: Maria Silva

**Perfil:**
- **Nome**: Maria Silva
- **Idade**: 42 anos
- **Situação**: Profissional em processo de recolocação
- **Experiência**: 15 anos na área administrativa
- **Contexto**: Demitida durante a pandemia, busca nova oportunidade

**Características:**
- Conhecimento básico de tecnologia
- Prefere usar tanto celular quanto computador
- Busca oportunidades que valorizem sua experiência
- Precisa atualizar habilidades para o mercado atual

### 3.2 Necessidades Identificadas

1. **Cadastro de Perfil Profissional**
   - Atualizar informações profissionais
   - Destacar experiência e habilidades
   - Facilitar processo de candidatura

2. **Visualização de Oportunidades**
   - Ver vagas disponíveis de forma clara
   - Filtrar por localização, tipo de trabalho
   - Entender requisitos e benefícios

3. **Acompanhamento de Candidaturas**
   - Saber status de cada candidatura
   - Organizar múltiplas aplicações
   - Receber atualizações

4. **Dashboard com Métricas**
   - Ver progresso na busca por emprego
   - Estatísticas de candidaturas
   - Motivação através de números

5. **Sincronização entre Dispositivos**
   - Acessar informações no celular e computador
   - Continuidade de uso
   - Dados sempre atualizados

---

## 4. Tecnologias Utilizadas

### 4.1 Mobile (React Native/Expo)

- **React Native**: Framework para desenvolvimento mobile
- **Expo**: Plataforma e ferramentas para React Native
- **React Navigation**: Navegação entre telas
  - Stack Navigator
  - Bottom Tab Navigator
- **Axios**: Cliente HTTP para requisições à API
- **AsyncStorage**: Persistência local de dados
- **Expo Linear Gradient**: Componentes visuais

### 4.2 Web (Next.js)

- **Next.js 14**: Framework React com App Router
- **React 18**: Biblioteca JavaScript
- **Tailwind CSS**: Framework CSS utilitário
- **Axios**: Cliente HTTP
- **React Query (@tanstack/react-query)**: Gerenciamento de estado e cache
- **PostCSS & Autoprefixer**: Processamento de CSS

### 4.3 Backend (Node.js/Express)

- **Node.js**: Runtime JavaScript
- **Express.js**: Framework web
- **PostgreSQL**: Banco de dados relacional
- **pg**: Driver PostgreSQL para Node.js
- **CORS**: Middleware para Cross-Origin Resource Sharing
- **Body Parser**: Parsing de requisições HTTP
- **dotenv**: Gerenciamento de variáveis de ambiente

### 4.4 Infraestrutura

- **Docker**: Containerização de aplicações
- **Docker Compose**: Orquestração de containers
- **PostgreSQL 15**: Banco de dados em container

---

## 5. Estrutura do Projeto

### 5.1 Estrutura de Diretórios

```
fiap/
├── api/                    # Backend API
│   ├── database/
│   │   ├── db.js          # Configuração do PostgreSQL
│   │   ├── schema.sql     # Schema do banco de dados
│   │   └── seed.sql       # Dados iniciais
│   ├── server.js          # Servidor Express
│   ├── Dockerfile         # Imagem Docker da API
│   └── package.json       # Dependências da API
│
├── web/                    # Plataforma Web
│   ├── app/               # App Router do Next.js
│   │   ├── layout.js      # Layout principal
│   │   ├── page.js        # Página inicial
│   │   └── providers/     # Providers React
│   ├── components/        # Componentes React
│   ├── contexts/          # Contextos (AuthContext)
│   ├── services/          # Serviços (API)
│   ├── Dockerfile         # Imagem Docker da Web
│   └── package.json       # Dependências da Web
│
├── mobile/                 # Aplicativo Mobile
│   ├── src/
│   │   ├── contexts/     # Contextos React
│   │   ├── screens/       # Telas do aplicativo
│   │   └── services/      # Serviços (API)
│   ├── App.js             # Componente raiz
│   └── package.json       # Dependências do Mobile
│
├── docker-compose.yml     # Configuração Docker Compose
└── README.md              # Documentação principal
```

### 5.2 Organização do Código

**Mobile:**
- Separação por funcionalidade (screens, contexts, services)
- Componentes reutilizáveis
- Navegação centralizada no App.js

**Web:**
- App Router do Next.js 14
- Componentes modulares
- Contextos para estado global
- Serviços para comunicação com API

**API:**
- Rotas organizadas por recurso
- Configuração de banco centralizada
- Scripts SQL separados

---

## 6. API Backend

### 6.1 Visão Geral

A API Backend é desenvolvida com Express.js e fornece endpoints RESTful para comunicação entre o aplicativo mobile e a plataforma web. Todos os dados são armazenados em PostgreSQL.

### 6.2 Endpoints Disponíveis

#### Autenticação

**POST /auth/login**
- **Descrição**: Autentica um usuário
- **Body**:
  ```json
  {
    "email": "string",
    "password": "string"
  }
  ```
- **Resposta**: Objeto do usuário (sem senha)
- **Status**: 200 (sucesso), 401 (credenciais inválidas)

**POST /auth/register**
- **Descrição**: Registra um novo usuário
- **Body**:
  ```json
  {
    "name": "string",
    "email": "string",
    "password": "string"
  }
  ```
- **Resposta**: Objeto do usuário criado
- **Status**: 201 (criado), 400 (email já existe)

#### Usuários

**GET /users**
- **Descrição**: Lista todos os usuários
- **Resposta**: Array de usuários
- **Status**: 200

**GET /users/:id**
- **Descrição**: Obtém um usuário por ID
- **Parâmetros**: `id` (path parameter)
- **Resposta**: Objeto do usuário
- **Status**: 200, 404 (não encontrado)

**PUT /users/:id**
- **Descrição**: Atualiza um usuário
- **Parâmetros**: `id` (path parameter)
- **Body**:
  ```json
  {
    "name": "string (opcional)",
    "email": "string (opcional)",
    "phone": "string (opcional)",
    "experience": "string (opcional)",
    "skills": "string (opcional)"
  }
  ```
- **Resposta**: Objeto do usuário atualizado
- **Status**: 200, 404 (não encontrado)

#### Oportunidades

**GET /opportunities**
- **Descrição**: Lista todas as oportunidades
- **Resposta**: Array de oportunidades ordenadas por data
- **Status**: 200

**GET /opportunities/:id**
- **Descrição**: Obtém uma oportunidade por ID
- **Parâmetros**: `id` (path parameter)
- **Resposta**: Objeto da oportunidade
- **Status**: 200, 404 (não encontrada)

**POST /opportunities**
- **Descrição**: Cria uma nova oportunidade
- **Body**:
  ```json
  {
    "title": "string",
    "company": "string",
    "location": "string",
    "type": "string",
    "salary": "string",
    "description": "string",
    "requirements": "string"
  }
  ```
- **Resposta**: Objeto da oportunidade criada
- **Status**: 201 (criado)

#### Candidaturas

**GET /applications**
- **Descrição**: Lista candidaturas (com filtros opcionais)
- **Query Parameters**:
  - `userId` (opcional): Filtrar por usuário
  - `opportunityId` (opcional): Filtrar por oportunidade
- **Resposta**: Array de candidaturas
- **Status**: 200

**GET /applications/:id**
- **Descrição**: Obtém uma candidatura por ID
- **Parâmetros**: `id` (path parameter)
- **Resposta**: Objeto da candidatura
- **Status**: 200, 404 (não encontrada)

**POST /applications**
- **Descrição**: Cria uma nova candidatura
- **Body**:
  ```json
  {
    "userId": "number",
    "opportunityId": "number",
    "status": "string (opcional, padrão: 'pending')"
  }
  ```
- **Resposta**: Objeto da candidatura criada
- **Status**: 201 (criado), 400 (já existe ou dados inválidos)

**PUT /applications/:id**
- **Descrição**: Atualiza uma candidatura
- **Parâmetros**: `id` (path parameter)
- **Body**:
  ```json
  {
    "status": "string (opcional)"
  }
  ```
- **Resposta**: Objeto da candidatura atualizada
- **Status**: 200, 404 (não encontrada)

**DELETE /applications/:id**
- **Descrição**: Deleta uma candidatura
- **Parâmetros**: `id` (path parameter)
- **Status**: 204 (sem conteúdo), 404 (não encontrada)

#### Health Check

**GET /health**
- **Descrição**: Verifica status da API e conexão com banco
- **Resposta**:
  ```json
  {
    "status": "ok",
    "database": "connected",
    "timestamp": "ISO 8601"
  }
  ```
- **Status**: 200 (ok), 503 (erro)

### 6.3 Configuração

**Variáveis de Ambiente:**
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=workflow
DB_USER=postgres
DB_PASSWORD=postgres
PORT=3001
NODE_ENV=development
```

**Porta Padrão**: 3001

---

## 7. Plataforma Web

### 7.1 Visão Geral

A plataforma web é desenvolvida com Next.js 14 usando o App Router. Oferece uma interface moderna e responsiva para gerenciamento completo de perfil, visualização de oportunidades e acompanhamento de progresso.

### 7.2 Funcionalidades

#### Dashboard
- Estatísticas de candidaturas
- Cards com métricas (total, pendentes, aprovadas, recusadas)
- Barra de progresso
- Mensagem personalizada de boas-vindas

#### Oportunidades
- Grid responsivo com cards de vagas
- Modal com detalhes completos
- Botão de candidatura
- Informações: título, empresa, localização, tipo, salário, descrição, requisitos

#### Perfil
- Visualização de dados do usuário
- Edição de informações:
  - Nome
  - Email
  - Telefone
  - Experiência
  - Habilidades
- Salvamento de alterações

#### Autenticação
- Tela de login
- Registro de novo usuário
- Persistência de sessão
- Logout

### 7.3 Componentes Principais

- **Dashboard**: Componente principal com estatísticas
- **LoginForm**: Formulário de autenticação
- **OpportunitiesList**: Lista de oportunidades em grid
- **ProfileSection**: Seção de perfil editável
- **StatsCards**: Cards com métricas
- **Navigation**: Barra de navegação superior

### 7.4 Tecnologias Específicas

- **Next.js 14 App Router**: Roteamento moderno
- **Tailwind CSS**: Estilização utilitária
- **React Query**: Cache e sincronização de dados
- **Axios**: Cliente HTTP
- **Context API**: Gerenciamento de autenticação

### 7.5 Responsividade

- Design mobile-first
- Breakpoints do Tailwind CSS
- Grid adaptativo
- Componentes responsivos

---

## 8. Aplicativo Mobile

### 8.1 Visão Geral

O aplicativo mobile é desenvolvido com React Native usando Expo. Oferece uma experiência nativa para iOS e Android, com sincronização completa com a plataforma web.

### 8.2 Funcionalidades

#### Tela Inicial (Home)
- Mensagem de boas-vindas personalizada
- Cards com estatísticas resumidas
- Botões de navegação rápida
- Pull-to-refresh

#### Oportunidades
- Lista scrollável de vagas
- Cards com informações essenciais
- Navegação para detalhes
- Pull-to-refresh

#### Detalhes da Vaga
- Informações completas da oportunidade
- Botão de candidatura
- Feedback visual de candidatura enviada
- Navegação de volta

#### Dashboard
- Estatísticas detalhadas
- 5 cards com métricas
- Barra de progresso
- Pull-to-refresh

#### Perfil
- Visualização de dados
- Edição de informações
- Campos editáveis:
  - Nome
  - Email
  - Telefone
  - Experiência
  - Habilidades
- Salvamento de alterações

#### Autenticação
- Tela de login
- Registro de novo usuário
- Persistência com AsyncStorage
- Navegação automática após login

### 8.3 Navegação

**Stack Navigator:**
- Login (tela inicial)
- Main (tabs)
- OpportunityDetail (detalhes da vaga)

**Bottom Tab Navigator:**
- Home (Início)
- Opportunities (Vagas)
- Dashboard
- Profile (Perfil)

### 8.4 Tecnologias Específicas

- **React Navigation**: Navegação entre telas
- **AsyncStorage**: Persistência local
- **Axios**: Cliente HTTP
- **Expo**: Plataforma e ferramentas
- **Context API**: Gerenciamento de autenticação

### 8.5 Acessibilidade Mobile

- AccessibilityLabel em todos os elementos interativos
- AccessibilityRole para elementos semânticos
- AccessibilityHint para dicas contextuais
- Contraste adequado de cores
- Suporte a leitores de tela

---

## 9. Banco de Dados

### 9.1 Estrutura do Banco

O banco de dados PostgreSQL possui três tabelas principais:

#### Tabela: users
```sql
- id (SERIAL PRIMARY KEY)
- name (VARCHAR(255) NOT NULL)
- email (VARCHAR(255) UNIQUE NOT NULL)
- password (VARCHAR(255) NOT NULL)
- phone (VARCHAR(50))
- experience (TEXT)
- skills (TEXT)
- created_at (TIMESTAMP DEFAULT CURRENT_TIMESTAMP)
- updated_at (TIMESTAMP DEFAULT CURRENT_TIMESTAMP)
```

#### Tabela: opportunities
```sql
- id (SERIAL PRIMARY KEY)
- title (VARCHAR(255) NOT NULL)
- company (VARCHAR(255) NOT NULL)
- location (VARCHAR(255) NOT NULL)
- type (VARCHAR(50) NOT NULL)
- salary (VARCHAR(100))
- description (TEXT)
- requirements (TEXT)
- created_at (TIMESTAMP DEFAULT CURRENT_TIMESTAMP)
- updated_at (TIMESTAMP DEFAULT CURRENT_TIMESTAMP)
```

#### Tabela: applications
```sql
- id (SERIAL PRIMARY KEY)
- user_id (INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE)
- opportunity_id (INTEGER NOT NULL REFERENCES opportunities(id) ON DELETE CASCADE)
- status (VARCHAR(50) DEFAULT 'pending')
- created_at (TIMESTAMP DEFAULT CURRENT_TIMESTAMP)
- updated_at (TIMESTAMP DEFAULT CURRENT_TIMESTAMP)
- UNIQUE(user_id, opportunity_id)
```

### 9.2 Relacionamentos

- **users** 1:N **applications** (um usuário pode ter múltiplas candidaturas)
- **opportunities** 1:N **applications** (uma oportunidade pode ter múltiplas candidaturas)
- **applications** N:1 **users** (muitas candidaturas pertencem a um usuário)
- **applications** N:1 **opportunities** (muitas candidaturas pertencem a uma oportunidade)

### 9.3 Índices

Para otimização de performance:
- `idx_applications_user_id`: Índice em user_id da tabela applications
- `idx_applications_opportunity_id`: Índice em opportunity_id da tabela applications
- `idx_applications_status`: Índice em status da tabela applications
- `idx_users_email`: Índice em email da tabela users

### 9.4 Triggers

Função `update_updated_at_column()` atualiza automaticamente o campo `updated_at` quando registros são modificados:
- Trigger em `users`
- Trigger em `opportunities`
- Trigger em `applications`

### 9.5 Dados Iniciais (Seed)

O arquivo `seed.sql` contém:
- 1 usuário de teste: maria@example.com / 123456
- 5 oportunidades de emprego de exemplo

---

## 10. Docker e Containerização

### 10.1 Estrutura Docker

O projeto utiliza Docker Compose para orquestrar três serviços:

1. **postgres**: Banco de dados PostgreSQL 15
2. **api**: API Backend Node.js/Express
3. **web**: Plataforma Web Next.js

### 10.2 Configuração Docker Compose

**Serviços:**
- **PostgreSQL**: Porta 5432, volume persistente, health check
- **API**: Porta 3001, depende do PostgreSQL, health check
- **Web**: Porta 3000, depende da API

**Rede:**
- Rede isolada `workflow-network` para comunicação entre serviços

**Volumes:**
- `postgres_data`: Volume persistente para dados do PostgreSQL

### 10.3 Comandos Docker

**Iniciar serviços:**
```bash
docker-compose up -d
```

**Verificar status:**
```bash
docker-compose ps
```

**Ver logs:**
```bash
docker-compose logs -f
```

**Parar serviços:**
```bash
docker-compose down
```

**Reconstruir imagens:**
```bash
docker-compose build
docker-compose up -d
```

### 10.4 Health Checks

- **PostgreSQL**: Verifica se o banco está pronto para conexões
- **API**: Verifica se a API responde e se o banco está conectado

---

## 11. Instalação e Configuração

### 11.1 Pré-requisitos

#### Opção 1: Docker (Recomendado)
- Docker instalado
- Docker Compose instalado

#### Opção 2: Execução Local
- Node.js 18 ou superior
- npm ou yarn
- PostgreSQL instalado e rodando
- Expo CLI (para mobile)

### 11.2 Instalação com Docker

**Passo 1: Clonar o repositório**
```bash
git clone <url-do-repositorio>
cd fiap
```

**Passo 2: Configurar variáveis de ambiente (opcional)**
```bash
cp .env.example .env
# Edite .env se necessário
```

**Passo 3: Iniciar serviços**
```bash
docker-compose up -d
```

**Passo 4: Verificar status**
```bash
docker-compose ps
```

**Acessos:**
- API: http://localhost:3001
- Web: http://localhost:3000
- PostgreSQL: localhost:5432

### 11.3 Instalação Local

**Passo 1: Configurar Banco de Dados**
```bash
createdb workflow
psql -U postgres -d workflow -f api/database/schema.sql
psql -U postgres -d workflow -f api/database/seed.sql
```

**Passo 2: Configurar API**
```bash
cd api
npm install
cp .env.example .env
# Edite .env com suas configurações
npm start
```

**Passo 3: Configurar Web**
```bash
cd web
npm install
npm run dev
```

**Passo 4: Configurar Mobile**
```bash
cd mobile
npm install
npx expo start
```

### 11.4 Variáveis de Ambiente

**API (.env):**
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=workflow
DB_USER=postgres
DB_PASSWORD=postgres
PORT=3001
NODE_ENV=development
```

**Web (.env.local):**
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

---

## 12. Funcionalidades

### 12.1 Funcionalidades do Mobile

✅ **Autenticação**
- Login com email e senha
- Registro de novo usuário
- Persistência de sessão
- Logout

✅ **Perfil**
- Visualização de dados do usuário
- Edição de informações profissionais
- Campos: nome, email, telefone, experiência, habilidades
- Salvamento de alterações

✅ **Oportunidades**
- Lista de vagas disponíveis
- Detalhes completos de cada vaga
- Candidatura a vagas
- Feedback visual de candidatura

✅ **Dashboard**
- Estatísticas de candidaturas
- Cards com métricas
- Barra de progresso
- Atualização em tempo real

✅ **Sincronização**
- Dados sincronizados com a web
- Pull-to-refresh
- Atualização automática

### 12.2 Funcionalidades da Web

✅ **Autenticação**
- Login com email e senha
- Registro de novo usuário
- Persistência de sessão
- Logout

✅ **Dashboard**
- Visão geral com estatísticas
- Cards com métricas detalhadas
- Barra de progresso
- Mensagem personalizada

✅ **Oportunidades**
- Grid responsivo de vagas
- Modal com detalhes completos
- Candidatura a vagas
- Informações organizadas

✅ **Perfil**
- Visualização de dados
- Edição completa de informações
- Salvamento de alterações
- Sincronização com mobile

✅ **Navegação**
- Menu superior
- Navegação entre seções
- Interface intuitiva

### 12.3 Funcionalidades da API

✅ **Autenticação**
- Login de usuários
- Registro de novos usuários
- Validação de credenciais

✅ **CRUD de Usuários**
- Listar usuários
- Obter usuário por ID
- Atualizar usuário

✅ **CRUD de Oportunidades**
- Listar oportunidades
- Obter oportunidade por ID
- Criar nova oportunidade

✅ **CRUD de Candidaturas**
- Listar candidaturas (com filtros)
- Obter candidatura por ID
- Criar candidatura
- Atualizar candidatura
- Deletar candidatura

✅ **Health Check**
- Verificação de status da API
- Verificação de conexão com banco

---

## 13. Acessibilidade

### 13.1 Acessibilidade Mobile

**Implementações:**
- **AccessibilityLabel**: Todos os elementos interativos possuem labels descritivos
- **AccessibilityRole**: Elementos semânticos corretos (button, header, text)
- **AccessibilityHint**: Dicas contextuais sobre ações
- **Contraste de Cores**: Cores seguem padrão de contraste mínimo
- **Navegação por Teclado**: Suporte completo para navegação sem toque
- **Tamanhos de Fonte**: Fonte legível e ajustável pelo sistema

**Exemplos:**
```javascript
<Button
  accessibilityLabel="Campo para inserir e-mail"
  accessibilityRole="button"
  accessibilityHint="Navega para a lista de vagas disponíveis"
/>
```

### 13.2 Acessibilidade Web

**Implementações:**
- **HTML Semântico**: Uso de tags semânticas (nav, main, article, section)
- **ARIA Labels**: Atributos aria-label, aria-labelledby, aria-describedby
- **ARIA Roles**: role="navigation", role="dialog", role="alert", etc.
- **Navegação por Teclado**: Tab, Enter, Espaço funcionam em todos os elementos
- **Foco Visível**: Outline destacado em elementos focados
- **Contraste WCAG AA**: Contraste mínimo de 4.5:1 para texto normal
- **Landmarks**: Estrutura de navegação clara para leitores de tela
- **Formulários Acessíveis**: Labels associados, campos required, mensagens de erro

**Exemplos:**
```html
<nav role="navigation" aria-label="Navegação principal">
<button aria-label="Candidatar-se a esta vaga">
<input aria-required="true" aria-describedby="email-error">
```

### 13.3 Testes de Acessibilidade

**Ferramentas Recomendadas:**
- **Mobile**: TalkBack (Android), VoiceOver (iOS)
- **Web**: 
  - axe DevTools
  - WAVE (Web Accessibility Evaluation Tool)
  - Lighthouse Accessibility Audit
  - Navegação apenas com teclado

**Checklist:**
- ✅ Todos os elementos interativos são focáveis
- ✅ Contraste de cores adequado
- ✅ Labels descritivos em todos os campos
- ✅ Navegação por teclado funcional
- ✅ ARIA labels implementados
- ✅ HTML semântico
- ✅ Foco visível
- ✅ Mensagens de erro acessíveis

---

## 14. Sincronização de Dados

### 14.1 Como Funciona

A sincronização é garantida através de:
- **API Centralizada**: Todas as requisições passam pela mesma API
- **Estrutura de Dados Unificada**: Mesma estrutura JSON em ambas as plataformas
- **Autenticação Compartilhada**: Sistema de autenticação único
- **Sincronização Bidirecional**: Alterações em qualquer plataforma são refletidas na outra

### 14.2 Fluxo de Sincronização

1. **Usuário faz alteração no Mobile**
   - Dados são enviados para a API
   - API atualiza o banco de dados
   - Web pode buscar dados atualizados

2. **Usuário faz alteração na Web**
   - Dados são enviados para a API
   - API atualiza o banco de dados
   - Mobile pode buscar dados atualizados

3. **Atualização Automática**
   - Web: React Query invalida cache após mutações
   - Mobile: Pull-to-refresh ou atualização ao navegar

### 14.3 Exemplos de Sincronização

**Candidatura:**
- Usuário se candidata no mobile
- Candidatura é salva na API
- Dashboard na web mostra candidatura atualizada

**Perfil:**
- Usuário edita telefone na web
- Alteração é salva na API
- Perfil no mobile mostra telefone atualizado

**Estatísticas:**
- Candidaturas são contadas em tempo real
- Dashboard em ambas plataformas mostra números consistentes

---

## 15. Guia de Testes

### 15.1 Testando a API

**Health Check:**
```bash
curl http://localhost:3001/health
```

**Login:**
```bash
curl -X POST http://localhost:3001/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "maria@example.com", "password": "123456"}'
```

**Listar Oportunidades:**
```bash
curl http://localhost:3001/opportunities
```

### 15.2 Testando a Web

1. Acesse http://localhost:3000
2. Faça login com: maria@example.com / 123456
3. Explore o Dashboard
4. Visualize Oportunidades
5. Edite o Perfil
6. Candidatar-se a uma vaga

### 15.3 Testando o Mobile

1. Inicie o Expo: `npx expo start`
2. Abra no emulador ou dispositivo físico
3. Faça login
4. Explore todas as telas
5. Teste candidaturas
6. Edite o perfil
7. Verifique sincronização

### 15.4 Cenários de Teste

**Cenário 1: Fluxo Completo de Candidatura**
1. Login na web
2. Candidatar-se a 2 vagas
3. Verificar Dashboard (2 candidaturas)
4. Login no mobile
5. Candidatar-se a 1 vaga
6. Verificar Dashboard (3 candidaturas no total)
7. Voltar na web e atualizar
8. Verificar sincronização

**Cenário 2: Atualização de Perfil**
1. Editar telefone no mobile
2. Salvar
3. Abrir perfil na web
4. Verificar se telefone foi atualizado

**Cenário 3: Criar Nova Conta**
1. Clicar em "Criar conta"
2. Preencher dados
3. Criar conta
4. Verificar login automático
5. Verificar Dashboard

---

## 16. Troubleshooting

### 16.1 Problemas Comuns

**API não responde:**
```bash
# Verificar se API está rodando
docker-compose ps api
# Ver logs
docker-compose logs api
# Reiniciar
docker-compose restart api
```

**Banco de dados não conecta:**
```bash
# Verificar PostgreSQL
docker-compose ps postgres
# Ver logs
docker-compose logs postgres
# Verificar conexão
docker-compose exec postgres psql -U postgres -d workflow -c "SELECT 1;"
```

**Web não carrega:**
```bash
# Verificar se web está rodando
docker-compose ps web
# Ver logs
docker-compose logs web
# Reconstruir
docker-compose up -d --build web
```

**Mobile não conecta à API:**
- Verificar se API está acessível: `curl http://localhost:3001/health`
- Se estiver no dispositivo físico, usar IP local em vez de localhost
- Editar `mobile/src/services/api.js` com IP correto

**Dados não sincronizam:**
- Fazer refresh manual (F5 na web, pull-to-refresh no mobile)
- Verificar se ambas estão usando a mesma API
- Limpar cache (Ctrl+Shift+Delete na web)

### 16.2 Comandos Úteis

**Ver logs de todos os serviços:**
```bash
docker-compose logs -f
```

**Reiniciar todos os serviços:**
```bash
docker-compose restart
```

**Limpar tudo e recomeçar:**
```bash
docker-compose down -v
docker-compose up -d
```

---

## 17. Justificativas Técnicas

### 17.1 Escolha de Tecnologias

**React Native/Expo:**
- Desenvolvimento multiplataforma (iOS e Android)
- Código compartilhado entre plataformas
- Hot reload para desenvolvimento rápido
- Ecossistema maduro e comunidade ativa

**Next.js:**
- Framework React moderno com App Router
- Server-side rendering e otimizações automáticas
- Excelente experiência de desenvolvimento
- Suporte a TypeScript e ferramentas modernas

**Node.js/Express:**
- JavaScript no backend (mesma linguagem do frontend)
- Framework leve e flexível
- Grande ecossistema de pacotes
- Fácil integração com PostgreSQL

**PostgreSQL:**
- Banco de dados relacional robusto
- Suporte a transações ACID
- Performance e escalabilidade
- Open source e amplamente utilizado

**Docker:**
- Isolamento de dependências
- Ambiente consistente entre desenvolvimento e produção
- Facilita deploy e manutenção
- Orquestração simples com Docker Compose

### 17.2 Arquitetura

**API Centralizada:**
- Fonte única de verdade para dados
- Facilita sincronização entre plataformas
- Manutenção simplificada
- Escalabilidade

**Separação de Responsabilidades:**
- Frontend (Mobile e Web) apenas para UI
- Backend para lógica de negócio e dados
- Banco de dados para persistência
- Cada componente com responsabilidade clara

**RESTful API:**
- Padrão amplamente conhecido
- Fácil integração
- Escalável
- Documentação simples

### 17.3 Acessibilidade

**Mobile:**
- AccessibilityLabel, AccessibilityRole, AccessibilityHint
- Suporte a leitores de tela nativos
- Contraste adequado
- Navegação por teclado

**Web:**
- HTML semântico
- ARIA labels e roles
- Navegação por teclado
- Contraste WCAG AA
- Foco visível

### 17.4 Sincronização

**Estratégia:**
- API como fonte única de verdade
- Atualização em tempo real através de requisições
- Cache inteligente (React Query na web)
- Pull-to-refresh no mobile

**Benefícios:**
- Dados sempre consistentes
- Experiência unificada
- Facilita manutenção
- Escalável para múltiplos dispositivos

---

## Conclusão

O WorkFlow é uma solução completa e moderna para auxiliar profissionais em processo de recolocação. A arquitetura bem definida, uso de tecnologias modernas, foco em acessibilidade e sincronização entre plataformas garantem uma experiência de usuário excelente.

A solução atende às necessidades da persona Maria Silva, oferecendo uma interface intuitiva, funcionalidades essenciais e sincronização entre dispositivos, facilitando o processo de busca por novas oportunidades profissionais.

