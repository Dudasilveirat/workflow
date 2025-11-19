# 📦 Guia de Instalação e Execução

## Pré-requisitos

### Opção 1: Docker (Recomendado)
- Docker e Docker Compose instalados

### Opção 2: Execução Local
- Node.js 18 ou superior
- npm ou yarn
- PostgreSQL instalado e rodando
- Expo CLI (para o aplicativo mobile)
- Git

## Passo a Passo

### 1. Clonar o Repositório

```bash
git clone <url-do-repositorio>
cd fiap
```

## 🐳 Execução com Docker (Recomendado)

### 2. Configurar Variáveis de Ambiente (Opcional)

```bash
cp .env.example .env
# Edite .env se necessário
```

### 3. Iniciar Todos os Serviços

```bash
docker-compose up -d
```

Este comando irá:
- Criar e iniciar o banco de dados PostgreSQL
- Criar e iniciar a API Backend
- Criar e iniciar a plataforma Web
- Inicializar o banco com schema e dados iniciais

### 4. Verificar Status

```bash
docker-compose ps
```

### 5. Ver Logs

```bash
docker-compose logs -f
```

### 6. Acessar os Serviços

- **API**: http://localhost:3001
- **Web**: http://localhost:3000
- **PostgreSQL**: localhost:5432

### 7. Parar os Serviços

```bash
docker-compose down
```

📖 **Documentação completa**: Veja [DOCKER.md](./DOCKER.md)

## 💻 Execução Local (Sem Docker)

### 2. Configurar Banco de Dados PostgreSQL

```bash
# Criar banco de dados
createdb workflow

# Executar schema
psql -U postgres -d workflow -f api/database/schema.sql

# Executar seed (dados iniciais)
psql -U postgres -d workflow -f api/database/seed.sql
```

### 3. Instalar e Executar a API Backend

```bash
cd api
npm install
cp .env.example .env
# Edite .env com suas configurações do PostgreSQL
npm start
```

A API estará disponível em `http://localhost:3001`

### 3. Instalar e Executar a Plataforma Web

Abra um novo terminal:

```bash
cd web
npm install
npm run dev
```

A plataforma web estará disponível em `http://localhost:3000`

### 4. Instalar e Executar o Aplicativo Mobile

Abra um novo terminal:

```bash
cd mobile
npm install
npx expo start
```

**Opções de execução:**
- Pressione `a` para abrir no Android Emulator
- Pressione `i` para abrir no iOS Simulator
- Escaneie o QR code com o app Expo Go no seu celular

## Configuração para Dispositivo Físico

### Android/iOS

Se estiver testando no dispositivo físico, você precisará alterar a URL da API no arquivo `mobile/src/services/api.js`:

```javascript
const API_URL = __DEV__ 
  ? 'http://SEU_IP_LOCAL:3001'  // Substitua SEU_IP_LOCAL pelo seu IP
  : 'https://api-workflow.herokuapp.com';
```

Para descobrir seu IP local:
- **Windows**: `ipconfig` no CMD
- **Mac/Linux**: `ifconfig` ou `ip addr`

## Dados de Teste

### Usuário Padrão
- **Email**: maria@example.com
- **Senha**: 123456

### Criar Nova Conta
Você pode criar uma nova conta através da tela de login/registro em qualquer uma das plataformas.

## Estrutura de Portas

- **API Backend**: `http://localhost:3001`
- **Plataforma Web**: `http://localhost:3000`
- **Expo Dev Server**: `http://localhost:19000` (gerenciado automaticamente)

## Troubleshooting

### Erro de conexão com a API no mobile
- Verifique se a API está rodando
- Se estiver no dispositivo físico, use o IP local em vez de localhost
- Verifique se o firewall não está bloqueando a porta 3001

### Erro ao instalar dependências
- Limpe o cache: `npm cache clean --force`
- Delete `node_modules` e `package-lock.json`
- Execute `npm install` novamente

### Problemas com Expo
- Atualize o Expo CLI: `npm install -g expo-cli@latest`
- Limpe o cache: `npx expo start -c`

## Variáveis de Ambiente (Opcional)

### Web
Crie um arquivo `.env.local` na pasta `web/`:

```
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### Mobile
A URL da API é configurada diretamente no código. Para produção, altere em `mobile/src/services/api.js`.

## Próximos Passos

1. Execute a API primeiro
2. Execute a plataforma web
3. Execute o aplicativo mobile
4. Faça login com as credenciais de teste
5. Explore as funcionalidades em ambas as plataformas
6. Teste a sincronização entre app e web

