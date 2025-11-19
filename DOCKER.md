# 🐳 Guia Docker - WorkFlow

Este documento descreve como executar a aplicação usando Docker e Docker Compose.

## Pré-requisitos

- Docker instalado (versão 20.10 ou superior)
- Docker Compose instalado (versão 2.0 ou superior)

Verifique as instalações:
```bash
docker --version
docker-compose --version
```

## Estrutura Docker

O projeto utiliza Docker Compose para orquestrar três serviços:

1. **PostgreSQL** - Banco de dados
2. **API** - Backend Node.js/Express
3. **Web** - Frontend Next.js

## Executando com Docker Compose

### 1. Configurar Variáveis de Ambiente

Copie o arquivo de exemplo e ajuste se necessário:
```bash
cp .env.example .env
```

As variáveis padrão são:
- `DB_USER=postgres`
- `DB_PASSWORD=postgres`
- `DB_NAME=workflow`
- `DB_PORT=5432`

### 2. Iniciar Todos os Serviços

```bash
docker-compose up -d
```

Este comando irá:
- Baixar as imagens necessárias
- Criar os containers
- Inicializar o banco de dados com schema e dados iniciais
- Iniciar API e Web

### 3. Verificar Status

```bash
docker-compose ps
```

### 4. Ver Logs

Ver todos os logs:
```bash
docker-compose logs -f
```

Logs de um serviço específico:
```bash
docker-compose logs -f api
docker-compose logs -f web
docker-compose logs -f postgres
```

### 5. Parar os Serviços

```bash
docker-compose down
```

Para remover também os volumes (dados do banco):
```bash
docker-compose down -v
```

## Acessando os Serviços

Após iniciar os containers:

- **API Backend**: http://localhost:3001
- **Plataforma Web**: http://localhost:3000
- **PostgreSQL**: localhost:5432

## Comandos Úteis

### Reconstruir Imagens

Se você fez alterações no código:
```bash
docker-compose build
docker-compose up -d
```

### Executar Comandos Dentro dos Containers

**API:**
```bash
docker-compose exec api sh
```

**Web:**
```bash
docker-compose exec web sh
```

**PostgreSQL:**
```bash
docker-compose exec postgres psql -U postgres -d workflow
```

### Verificar Saúde dos Serviços

```bash
# API
curl http://localhost:3001/health

# Web
curl http://localhost:3000
```

### Limpar Tudo

Remover containers, volumes e imagens:
```bash
docker-compose down -v --rmi all
```

## Estrutura de Volumes

O Docker Compose cria um volume persistente para o PostgreSQL:
- `postgres_data`: Dados do banco de dados

Isso significa que os dados persistem mesmo após parar os containers.

## Desenvolvimento com Docker

### Modo Desenvolvimento (Hot Reload)

Para desenvolvimento com hot reload, você pode:

1. **API**: Execute localmente com `npm run dev` (conectando ao PostgreSQL do Docker)
2. **Web**: Execute localmente com `npm run dev` (conectando à API do Docker)

Ou modifique o `docker-compose.yml` para usar volumes de desenvolvimento.

### Executar Apenas o Banco de Dados

Se quiser executar apenas o PostgreSQL:
```bash
docker-compose up -d postgres
```

Depois execute API e Web localmente, apontando para o PostgreSQL do Docker.

## Troubleshooting

### Porta já em uso

Se as portas 3000, 3001 ou 5432 estiverem em uso:

1. Pare os serviços que estão usando essas portas
2. Ou modifique as portas no `docker-compose.yml`:
```yaml
ports:
  - "3002:3001"  # Muda porta externa para 3002
```

### Erro de conexão com banco

1. Verifique se o PostgreSQL está rodando:
```bash
docker-compose ps postgres
```

2. Verifique os logs:
```bash
docker-compose logs postgres
```

3. Aguarde alguns segundos após iniciar - o banco precisa de tempo para inicializar

### Erro ao construir imagens

1. Limpe o cache do Docker:
```bash
docker system prune -a
```

2. Reconstrua sem cache:
```bash
docker-compose build --no-cache
```

### Dados não persistem

Verifique se o volume está sendo criado:
```bash
docker volume ls
```

Se necessário, recrie o volume:
```bash
docker-compose down -v
docker-compose up -d
```

## Produção

Para produção, considere:

1. Usar variáveis de ambiente seguras
2. Configurar SSL/TLS
3. Usar secrets do Docker
4. Configurar backup automático do banco
5. Usar um registry de imagens privado

## Scripts Úteis

Crie scripts para facilitar o uso:

**start.sh:**
```bash
#!/bin/bash
docker-compose up -d
echo "Aguardando serviços iniciarem..."
sleep 5
docker-compose ps
```

**stop.sh:**
```bash
#!/bin/bash
docker-compose down
```

**logs.sh:**
```bash
#!/bin/bash
docker-compose logs -f
```

