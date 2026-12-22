# Guia de Deploy e Testes

## 📋 Checklist Pré-Deploy

- [ ] Chave da API Free Fire Community obtida
- [ ] Conta Netlify configurada
- [ ] Git local sincronizado
- [ ] npm ci rodou com sucesso
- [ ] netlify dev testado localmente

## 🛠️ Passo 1: Preparação Local

```bash
# Clonar/atualizar repositório
cd seu-projeto
git pull origin main

# Instalar dependências
npm ci

# Iniciar servidor de desenvolvimento
netlify dev
```

Acesse: http://localhost:8888

## 🔑 Passo 2: Configurar API Key no Netlify

### Opção A: Via Dashboard (Recomendado)

1. Acesse https://app.netlify.com
2. Selecione seu site
3. Build & Deploy → Environment
4. Clique "Edit variables"
5. Adicione nova variável:
   ```
   Key: FREEFIRE_API_KEY
   Value: sua_chave_aqui
   ```
6. Salve as mudanças

### Opção B: Via netlify.toml

```toml
[build.environment]
FREEFIRE_API_KEY = "sua_chave_aqui"
```

⚠️ **Nunca** commit a chave no git! Use secrets do Netlify.

## ✅ Passo 3: Testar Localmente

### 3.1 Testar Função de API

```bash
# Em outro terminal, com netlify dev rodando:
curl -X POST http://localhost:8888/.netlify/functions/player-profile \
  -H "Content-Type: application/json" \
  -d '{"id":"123456789"}'
```

**Resposta esperada:**
```json
{
  "success": true,
  "profile": {
    "id": "123456789",
    "nickname": "NickName",
    "level": 42,
    "headImg": "url...",
    ...
  }
}
```

### 3.2 Testar no Navegador

1. Acesse: http://localhost:8888/verify/
2. Digite um ID válido de teste (6-9 dígitos)
3. Clique "BUSCAR"
4. Espere carregamento
5. Deve exibir perfil do jogador ou erro

**Testar erros:**
- ID inválido (menos de 6 dígitos): "ID inválido"
- ID não encontrado: "Jogador não encontrado"

### 3.3 Testar Mobile

```bash
# Em outro terminal:
ngrok http 8888
```

Acesse a URL ngrok no seu celular

Ou use DevTools do navegador:
- Chrome: F12 → Ctrl+Shift+M (mobile mode)
- Firefox: Ctrl+Shift+M

## 📤 Passo 4: Deploy

### 4.1 Commit e Push

```bash
# Verificar mudanças
git status

# Adicionar arquivos
git add .

# Commit
git commit -m "Integração API Free Fire Community

- Função Netlify para buscar dados do jogador
- Atualizar tela de consulta e resultado
- Adicionar selo oficial da Garena
- Implementar verificação em tempo real

Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>"

# Push
git push origin main
```

### 4.2 Verificar Deploy Automático

1. Acesse https://app.netlify.com
2. Selecione seu site
3. Observe "Builds & Deploy"
4. Espere status "Published"

## 🧪 Passo 5: Testar em Produção

### 5.1 URLs de Teste

**Consulta de ID:**
```
https://seu-site.netlify.app/verify/
```

**Resultado:**
```
https://seu-site.netlify.app/verify/resultado/
```

### 5.2 Testes Funcionais

#### Teste 1: ID Válido
1. Ir para /verify/
2. Digitar um ID válido do seu Free Fire
3. Clicar BUSCAR
4. ✓ Deve exibir perfil com:
   - Banner do jogador
   - Avatar real
   - Nome correto
   - Nível, curtidas, patente reais
   - Selo da Garena
   - Badge "Verificado"

#### Teste 2: ID Inválido
1. Digitar "123" (menos de 6 dígitos)
2. Clicar BUSCAR
3. ✓ Deve mostrar erro "ID inválido"

#### Teste 3: Jogador Não Encontrado
1. Digitar um ID válido que não existe
2. Clicar BUSCAR
3. ✓ Deve mostrar erro "Jogador não encontrado"

#### Teste 4: Mobile
1. Acessar /verify/ em celular
2. Digitar ID
3. ✓ Interface deve ser responsiva
4. ✓ Texto deve ser legível
5. ✓ Botões devem ser clicáveis

#### Teste 5: Voltar à Consulta
1. Na página de resultado
2. Clicar "Voltar à consulta"
3. ✓ Deve retornar para /verify/ limpo

## 🐛 Troubleshooting

### Erro 500 - Server Error
**Solução:**
- Verificar se `FREEFIRE_API_KEY` está configurada
- Verificar logs no Netlify Functions
- Testar localmente com `netlify dev`

### Erro 404 - Player Not Found
**Solução:**
- Verificar se ID existe no Free Fire
- Verificar se formato do ID está correto

### Erro CORS - Invalid Origin
**Solução:**
- Verificar se requisição vem do mesmo origem
- Verificar headers em browser DevTools

### Função Não Carrega
**Solução:**
- Verificar se `player-profile.mjs` está em `netlify/functions/`
- Verificar se package.json existe
- Redeploy força reconstrução

### Dados Não Aparecem
**Solução:**
- Verificar se sessionStorage está habilitado
- Checar console do navegador (F12)
- Verificar se resultado.js está sendo carregado

## 📊 Monitoramento

### Logs do Netlify Functions

Acesse: https://app.netlify.com → seu-site → Functions

**Monitorar:**
- Erros de requisição
- Tempo de resposta
- Taxa de sucesso

### Analytics

Monitorar no Netlify:
- Requisições à função
- Performance
- Taxa de erro

## 🔄 Rollback

Se algo der errado:

```bash
# Ver histórico de deploys
netlify deploy:list

# Revert para versão anterior
netlify deploy --alias previous
```

Ou no Dashboard:
- Selecione site
- Vá para "Production deploys"
- Clique em deploy anterior
- Clique "Publish deploy"

## 📞 Suporte

Se precisar reverter tudo:

```bash
# Reverter commit local
git reset --hard HEAD~1

# Ou reverte arquivo específico
git checkout HEAD -- site/verify/verify.js
```

## ✨ Próximos Melhoramentos (Futuro)

- [ ] Implementar cache de resultados
- [ ] Adicionar histórico de consultas
- [ ] Integrar sistema de ranqueamento
- [ ] Adicionar análise de performance do jogador
- [ ] Integrar sistema de amigos
- [ ] Adicionar filtro por região

---

**Dúvidas?** Consulte CONFIGURACAO-API.md ou RESUMO-MUDANCAS.md
