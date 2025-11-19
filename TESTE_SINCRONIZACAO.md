# 🔄 Guia de Teste de Sincronização

Este documento descreve como testar a sincronização de dados entre o aplicativo mobile e a plataforma web.

## Pré-requisitos

1. API rodando em `http://localhost:3001`
2. Plataforma web rodando em `http://localhost:3000`
3. Aplicativo mobile rodando (Expo)

## Cenários de Teste

### Teste 1: Sincronização de Perfil

**Passos:**
1. Faça login no aplicativo mobile
2. Vá para a tela de Perfil
3. Edite algum campo (ex: telefone, experiência)
4. Salve as alterações
5. Abra a plataforma web no navegador
6. Faça login com a mesma conta
7. Vá para a aba "Perfil"
8. **Resultado esperado**: As alterações feitas no mobile devem aparecer na web

**Teste reverso:**
1. Edite o perfil na plataforma web
2. Salve as alterações
3. Volte ao aplicativo mobile
4. Vá para a tela de Perfil
5. **Resultado esperado**: As alterações feitas na web devem aparecer no mobile

### Teste 2: Sincronização de Candidaturas

**Passos:**
1. No aplicativo mobile, navegue até "Oportunidades"
2. Selecione uma vaga
3. Clique em "Candidatar-se"
4. Abra a plataforma web
5. Vá para o Dashboard
6. **Resultado esperado**: A candidatura deve aparecer nas estatísticas
7. Vá para "Oportunidades" na web
8. **Resultado esperado**: A vaga deve mostrar status de candidatura enviada

**Teste reverso:**
1. Na plataforma web, candidate-se a uma vaga
2. Volte ao aplicativo mobile
3. Vá para o Dashboard
4. **Resultado esperado**: A nova candidatura deve aparecer nas estatísticas

### Teste 3: Sincronização de Estatísticas

**Passos:**
1. No aplicativo mobile, vá para o Dashboard
2. Anote o número de candidaturas
3. Candidate-se a uma nova vaga
4. Atualize o Dashboard (pull-to-refresh)
5. **Resultado esperado**: O número de candidaturas deve aumentar
6. Na plataforma web, atualize a página
7. **Resultado esperado**: As estatísticas devem estar sincronizadas

### Teste 4: Sincronização de Oportunidades

**Passos:**
1. Na API, adicione uma nova oportunidade (ou use o endpoint POST)
2. No aplicativo mobile, vá para "Oportunidades"
3. Faça pull-to-refresh
4. **Resultado esperado**: A nova oportunidade deve aparecer
5. Na plataforma web, vá para "Oportunidades"
6. Atualize a página
7. **Resultado esperado**: A nova oportunidade deve aparecer

## Como Verificar

### Verificar Dados na API

Você pode verificar os dados diretamente na API:

```bash
# Ver todos os usuários
curl http://localhost:3001/users

# Ver todas as oportunidades
curl http://localhost:3001/opportunities

# Ver todas as candidaturas
curl http://localhost:3001/applications

# Ver candidaturas de um usuário específico
curl http://localhost:3001/applications?userId=1
```

### Verificar no Console

**Mobile:**
- Abra o console do Expo
- Verifique as requisições HTTP
- Confirme que as requisições estão sendo feitas para a API

**Web:**
- Abra o DevTools do navegador (F12)
- Vá para a aba "Network"
- Verifique as requisições para a API
- Confirme que os dados estão sendo atualizados

## Problemas Comuns

### Dados não sincronizam

**Possíveis causas:**
1. API não está rodando
2. URL da API incorreta no mobile/web
3. Cache do navegador (web)
4. AsyncStorage não atualizado (mobile)

**Soluções:**
1. Verifique se a API está rodando em `http://localhost:3001`
2. Verifique a URL da API nos arquivos de configuração
3. Limpe o cache do navegador (Ctrl+Shift+Delete)
4. Limpe o AsyncStorage no mobile (reinstale o app ou limpe os dados)

### Erro de CORS

Se aparecer erro de CORS, verifique se o servidor da API está configurado corretamente:

```javascript
// No arquivo api/server.js
app.use(cors()); // Deve estar presente
```

### Dados não aparecem após atualização

**Soluções:**
1. Faça pull-to-refresh no mobile
2. Atualize a página na web (F5)
3. Verifique se a requisição foi bem-sucedida no console

## Checklist de Sincronização

- [ ] Perfil editado no mobile aparece na web
- [ ] Perfil editado na web aparece no mobile
- [ ] Candidatura feita no mobile aparece na web
- [ ] Candidatura feita na web aparece no mobile
- [ ] Estatísticas sincronizadas entre plataformas
- [ ] Novas oportunidades aparecem em ambas as plataformas
- [ ] Dados persistem após fechar e reabrir os apps

## Observações

- A sincronização é **quase em tempo real** (depende de refresh manual)
- Para sincronização automática, seria necessário implementar WebSockets ou polling
- Os dados são armazenados em `api/db.json` (banco de dados JSON)
- Cada plataforma faz requisições independentes à API

