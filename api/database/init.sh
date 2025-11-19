#!/bin/bash
set -e

echo "🔄 Inicializando banco de dados..."

# Aguardar PostgreSQL estar pronto
until PGPASSWORD=$POSTGRES_PASSWORD psql -h "$POSTGRES_HOST" -U "$POSTGRES_USER" -d "$POSTGRES_DB" -c '\q' 2>/dev/null; do
  >&2 echo "⏳ PostgreSQL não está pronto ainda, aguardando..."
  sleep 1
done

echo "✅ PostgreSQL está pronto!"

# Executar schema
echo "📋 Criando schema do banco de dados..."
PGPASSWORD=$POSTGRES_PASSWORD psql -h "$POSTGRES_HOST" -U "$POSTGRES_USER" -d "$POSTGRES_DB" -f /docker-entrypoint-initdb.d/schema.sql

# Executar seed
echo "🌱 Inserindo dados iniciais..."
PGPASSWORD=$POSTGRES_PASSWORD psql -h "$POSTGRES_HOST" -U "$POSTGRES_USER" -d "$POSTGRES_DB" -f /docker-entrypoint-initdb.d/seed.sql

echo "✅ Banco de dados inicializado com sucesso!"

