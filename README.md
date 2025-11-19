# WorkFlow - Plataforma de Recolocação Profissional

## 📱 Sobre o Projeto

Solução digital completa composta por aplicativo mobile híbrido (React Native/Expo) e plataforma web (Next.js) para auxiliar profissionais em processo de recolocação no mercado de trabalho.

## 🎯 Persona

### Maria Silva, 42 anos - Profissional em Recolocação

**Características:**
- Trabalhou 15 anos na área administrativa
- Foi demitida durante a pandemia e busca recolocação
- Possui conhecimento básico de tecnologia
- Precisa atualizar suas habilidades para o mercado atual
- Busca oportunidades que valorizem sua experiência
- Prefere usar tanto celular quanto computador para gerenciar sua busca

**Necessidades:**
- Cadastro de perfil profissional
- Visualização de oportunidades de emprego
- Acompanhamento de candidaturas
- Dashboard com métricas de progresso
- Sincronização entre dispositivos

## 🏗️ Estrutura do Projeto

```
fiap/
├── mobile/          # Aplicativo React Native (Expo)
├── web/             # Plataforma Web (Next.js)
├── api/             # Backend API (Node.js/Express)
└── README.md
```

## 🚀 Tecnologias Utilizadas

### Mobile
- React Native
- Expo
- React Navigation
- Axios
- AsyncStorage

### Web
- Next.js 14
- React
- Tailwind CSS
- Axios
- React Query

### Backend
- Node.js
- Express
- PostgreSQL (banco de dados relacional)
- Docker & Docker Compose

## 📋 Funcionalidades

### Aplicativo Mobile
- ✅ Cadastro e login de usuário
- ✅ Perfil profissional editável
- ✅ Lista de oportunidades de emprego
- ✅ Detalhes de vagas
- ✅ Dashboard com estatísticas
- ✅ Sincronização com plataforma web

### Plataforma Web
- ✅ Dashboard completo
- ✅ Gerenciamento de perfil
- ✅ Visualização de oportunidades
- ✅ Gráficos e métricas
- ✅ Sincronização com app mobile

### API Backend
- ✅ Endpoints RESTful
- ✅ CRUD de usuários
- ✅ CRUD de oportunidades
- ✅ CRUD de candidaturas
- ✅ Sincronização de dados
- ✅ Banco de dados PostgreSQL
- ✅ Docker e Docker Compose

## ♿ Acessibilidade

### Mobile
- Labels descritivos em todos os campos
- Suporte a leitores de tela (AccessibilityLabel)
- Contraste adequado de cores
- Tamanhos de fonte ajustáveis
- Navegação por teclado

### Web
- HTML semântico
- ARIA labels
- Navegação por teclado
- Contraste WCAG AA
- Foco visível em elementos interativos

## 🎨 Design Responsivo

- Layout adaptável para diferentes tamanhos de tela
- Experiência consistente entre mobile e web
- Componentes reutilizáveis
- Design system unificado

## 📖 Guia de Teste e Uso

Para um guia completo passo a passo de como testar e utilizar a plataforma, consulte o arquivo **[GUIA_TESTE.md](./GUIA_TESTE.md)**.

## 📦 Como Executar

### Opção 1: Docker Compose (Recomendado)

**Pré-requisitos:**
- Docker e Docker Compose instalados

**Passos:**
```bash
# 1. Configurar variáveis de ambiente (opcional)
cp .env.example .env

# 2. Iniciar todos os serviços
docker-compose up -d

# 3. Verificar status
docker-compose ps

# 4. Ver logs
docker-compose logs -f
```

Acesse:
- **API**: http://localhost:3001
- **Web**: http://localhost:3000

Para parar:
```bash
docker-compose down
```

📖 **Documentação completa**: Veja [DOCKER.md](./DOCKER.md)

### Opção 2: Execução Local

**Pré-requisitos:**
- Node.js 18+
- npm ou yarn
- PostgreSQL instalado e rodando
- Expo CLI (para mobile)

**1. Configurar Banco de Dados:**
```bash
# Criar banco de dados
createdb workflow

# Executar schema
psql -U postgres -d workflow -f api/database/schema.sql

# Executar seed
psql -U postgres -d workflow -f api/database/seed.sql
```

**2. Configurar Variáveis de Ambiente:**
```bash
cd api
cp .env.example .env
# Edite .env com suas configurações
```

**3. Backend API:**
```bash
cd api
npm install
npm start
```

**4. Plataforma Web:**
```bash
cd web
npm install
npm run dev
```

**5. Aplicativo Mobile:**
```bash
cd mobile
npm install
npx expo start
```

## 📝 Justificativas Técnicas

### Integração App-Web
- **API RESTful centralizada**: Permite sincronização em tempo real entre app mobile e plataforma web
- **Estrutura de dados unificada**: Mesma estrutura JSON em ambas as plataformas garante consistência
- **Autenticação compartilhada**: Sistema de autenticação único permite acesso simultâneo
- **Sincronização bidirecional**: Alterações feitas em qualquer plataforma são refletidas na outra

### Acessibilidade Implementada

#### Mobile (React Native)
- **AccessibilityLabel**: Todos os elementos interativos possuem labels descritivos
- **AccessibilityRole**: Elementos semânticos (button, header, text, etc.)
- **AccessibilityHint**: Dicas contextuais para ações
- **Contraste de cores**: Cores seguem padrão de contraste mínimo
- **Navegação por teclado**: Suporte completo para navegação sem toque
- **Tamanhos de fonte**: Fonte legível e ajustável pelo sistema

#### Web (Next.js)
- **HTML Semântico**: Uso de tags semânticas (nav, main, article, etc.)
- **ARIA Labels**: Atributos aria-label, aria-labelledby, aria-describedby
- **ARIA Roles**: role="navigation", role="dialog", role="alert", etc.
- **Navegação por teclado**: Tab, Enter, Espaço funcionam em todos os elementos
- **Foco visível**: Outline destacado em elementos focados (focus-visible)
- **Contraste WCAG AA**: Contraste mínimo de 4.5:1 para texto normal
- **Landmarks**: Estrutura de navegação clara para leitores de tela

### Organização do Código

#### Mobile
```
mobile/
├── src/
│   ├── contexts/      # Contextos React (AuthContext)
│   ├── screens/        # Telas do aplicativo
│   ├── services/       # Serviços (API, storage)
│   └── components/     # Componentes reutilizáveis
├── assets/             # Imagens e recursos
└── App.js              # Componente raiz
```

#### Web
```
web/
├── app/                # App Router do Next.js
│   ├── layout.js       # Layout principal
│   ├── page.js         # Página inicial
│   └── providers/      # Providers (QueryProvider)
├── components/         # Componentes React
├── contexts/          # Contextos (AuthContext)
└── services/          # Serviços (API)
```

#### API
```
api/
├── server.js          # Servidor Express
├── database/          # Scripts de banco de dados
│   ├── db.js          # Configuração do PostgreSQL
│   ├── schema.sql     # Schema do banco
│   └── seed.sql       # Dados iniciais
└── Dockerfile         # Imagem Docker da API
```

### Design Responsivo
- **Mobile First**: Design pensado primeiro para mobile
- **Breakpoints**: Adaptação para tablet e desktop
- **Grid System**: Uso de grid responsivo (Tailwind CSS)
- **Flexbox**: Layout flexível em React Native
- **Componentes Adaptativos**: Componentes que se adaptam ao tamanho da tela

### Interatividade e Estado
- **React Hooks**: useState, useEffect, useContext
- **Context API**: Gerenciamento de estado global (autenticação)
- **React Query**: Cache e sincronização de dados na web
- **AsyncStorage**: Persistência local no mobile
- **Event Handlers**: onClick, onSubmit, onChange implementados

### Sincronização de Dados
- **API Centralizada**: Todas as requisições passam pela mesma API
- **Refresh Manual**: Pull-to-refresh em ambas as plataformas
- **Atualização Automática**: React Query invalida cache após mutações
- **Estado Otimista**: UI atualiza antes da confirmação do servidor

### Banco de Dados
- **PostgreSQL**: Banco de dados relacional robusto e escalável
- **Schema SQL**: Estrutura de tabelas bem definida
- **Migrations**: Scripts de inicialização e seed
- **Persistência**: Dados armazenados em volume Docker
- **Índices**: Otimização de queries com índices apropriados

### Containerização
- **Docker**: Containers para cada serviço
- **Docker Compose**: Orquestração de todos os serviços
- **Volumes**: Persistência de dados do PostgreSQL
- **Health Checks**: Monitoramento de saúde dos serviços
- **Networks**: Comunicação isolada entre containers

