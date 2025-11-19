# API Backend - WorkFlow

API RESTful desenvolvida com Express.js e PostgreSQL para integração entre o aplicativo mobile e a plataforma web.

## 🗄️ Banco de Dados

### Estrutura

O banco de dados PostgreSQL possui as seguintes tabelas:

- **users**: Usuários do sistema
- **opportunities**: Oportunidades de emprego
- **applications**: Candidaturas dos usuários

### Schema

O schema está definido em `database/schema.sql` e inclui:
- Definição de tabelas com constraints
- Índices para otimização
- Triggers para atualização automática de timestamps
- Relacionamentos entre tabelas (foreign keys)

### Dados Iniciais

O arquivo `database/seed.sql` contém dados de exemplo:
- 1 usuário de teste (maria@example.com / 123456)
- 5 oportunidades de emprego

## 📡 Endpoints

### Autenticação
- `POST /auth/login` - Login de usuário
- `POST /auth/register` - Registro de novo usuário

### Usuários
- `GET /users` - Listar todos os usuários
- `GET /users/:id` - Obter usuário por ID
- `PUT /users/:id` - Atualizar usuário

### Oportunidades
- `GET /opportunities` - Listar todas as oportunidades
- `GET /opportunities/:id` - Obter oportunidade por ID
- `POST /opportunities` - Criar nova oportunidade

### Candidaturas
- `GET /applications` - Listar candidaturas (suporta query params: userId, opportunityId)
- `GET /applications/:id` - Obter candidatura por ID
- `POST /applications` - Criar nova candidatura
- `PUT /applications/:id` - Atualizar candidatura
- `DELETE /applications/:id` - Deletar candidatura

### Health Check
- `GET /health` - Verificar status da API e conexão com banco

## 🚀 Como Executar

### Com Docker (Recomendado)

```bash
# Na raiz do projeto
docker-compose up -d api
```

### Localmente

**Pré-requisitos:**
- Node.js 18+
- PostgreSQL rodando

**Passos:**

1. Instalar dependências:
```bash
npm install
```

2. Configurar variáveis de ambiente:
```bash
cp .env.example .env
# Edite .env com suas configurações
```

3. Inicializar banco de dados:
```bash
# Criar banco
createdb workflow

# Executar schema
psql -U postgres -d workflow -f database/schema.sql

# Executar seed
psql -U postgres -d workflow -f database/seed.sql
```

4. Iniciar servidor:
```bash
npm start
# ou para desenvolvimento com hot reload
npm run dev
```

A API estará disponível em `http://localhost:3001`

## 🔧 Variáveis de Ambiente

Crie um arquivo `.env` baseado em `.env.example`:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=workflow
DB_USER=postgres
DB_PASSWORD=postgres
PORT=3001
NODE_ENV=development
```

## 📊 Estrutura do Código

```
api/
├── database/
│   ├── db.js          # Configuração do pool de conexões
│   ├── schema.sql     # Schema do banco de dados
│   └── seed.sql       # Dados iniciais
├── server.js          # Servidor Express e rotas
├── Dockerfile         # Imagem Docker
├── package.json       # Dependências
└── .env.example       # Exemplo de variáveis de ambiente
```

## 🔍 Consultas Úteis

### Conectar ao banco via Docker

```bash
docker-compose exec postgres psql -U postgres -d workflow
```

### Verificar dados

```sql
-- Ver todos os usuários
SELECT * FROM users;

-- Ver todas as oportunidades
SELECT * FROM opportunities;

-- Ver candidaturas de um usuário
SELECT a.*, o.title, o.company 
FROM applications a
JOIN opportunities o ON a.opportunity_id = o.id
WHERE a.user_id = 1;
```

## 🛠️ Desenvolvimento

### Adicionar Nova Rota

1. Adicione a rota em `server.js`
2. Use a função `query()` do `database/db.js` para acessar o banco
3. Trate erros adequadamente
4. Retorne status HTTP apropriados

### Migrations

Para adicionar novas tabelas ou modificar schema:

1. Crie um novo arquivo SQL em `database/`
2. Execute manualmente ou crie um script de migration
3. Atualize o `schema.sql` principal

## 📝 Notas

- As senhas são armazenadas em texto plano (apenas para demonstração)
- Em produção, use hash (bcrypt) para senhas
- O banco usa timestamps automáticos (`created_at`, `updated_at`)
- Foreign keys garantem integridade referencial
