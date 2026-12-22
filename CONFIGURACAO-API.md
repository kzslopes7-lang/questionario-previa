# Configuração da API Free Fire Community

## Pré-requisitos

1. **Conta no Free Fire Community Portal**
   - Acesse: https://docs.freefirecommunity.com/
   - Faça login ou crie uma conta

2. **Gerar Chave de API**
   - No painel da Free Fire Community
   - Navegue até "API Keys" ou "Applications"
   - Crie uma nova chave de aplicação
   - Copie a chave (você precisará dela)

## Configurar no Netlify

### Via Dashboard Netlify

1. **Ir para Site Settings**
   - Acesse https://app.netlify.com/
   - Selecione seu site
   - Vá para "Build & Deploy" → "Environment"

2. **Adicionar Variável**
   - Clique em "Edit variables"
   - Adicione uma nova variável:
     - **Key:** `FREEFIRE_API_KEY`
     - **Value:** `sua_chave_api_aqui`
   - Clique em "Save"

3. **Redeploy**
   - A mudança entra em vigor no próximo deploy
   - Você pode fazer um redeploy manual ou fazer um novo push

### Via arquivo netlify.toml (Alternativa)

```toml
[build]
  command = "npm ci"
  functions = "netlify/functions"
  environment = { FREEFIRE_API_KEY = "@secret/FREEFIRE_API_KEY" }
```

## Endpoints da API Free Fire Community

A função atual chama:
```
GET https://api.freefirecommunity.com/player/BR/{playerId}
```

**Resposta esperada:**
```json
{
  "id": "123456789",
  "nickname": "NickName",
  "level": 42,
  "headImg": "https://url-da-foto-de-perfil",
  "region": "BR",
  "likes": 250,
  "rank": "Ouro",
  "bannerImage": "https://url-do-banner",
  "experience": 1000000,
  "createDate": "2020-01-15"
}
```

## Testando Localmente

Para testar a função localmente:

```bash
# Instalar dependências
npm ci

# Iniciar servidor local do Netlify
netlify dev

# A função estará disponível em:
# http://localhost:8888/.netlify/functions/player-profile
```

Envie um POST request:
```bash
curl -X POST http://localhost:8888/.netlify/functions/player-profile \
  -H "Content-Type: application/json" \
  -d '{"id":"123456789"}'
```

## Tratamento de Erros

A função retorna:

| Status | Erro | Significado |
|--------|------|-------------|
| 200 | — | Sucesso |
| 400 | invalid_request | Dados enviados inválidos |
| 400 | invalid_player_id | ID do jogador inválido |
| 403 | invalid_origin | CORS bloqueado |
| 404 | player_not_found | Jogador não encontrado |
| 405 | method_not_allowed | Apenas POST permitido |
| 500 | server_error | Erro no servidor |
| 500 | invalid_origin | CORS bloqueado |
| 504 | timeout | Requisição expirou |

## Rate Limiting

Consulte a documentação da Free Fire Community para saber os limites de requisições por segundo/hora.

**Recomendação:** Implementar cache de resultados para reduzir requisições.

## Segurança

- ✓ Chave da API fica segura no servidor do Netlify
- ✓ Não é exposta no código cliente
- ✓ CORS validado
- ✓ Validação de entrada (ID do jogador)
- ✓ Headers de segurança configurados
