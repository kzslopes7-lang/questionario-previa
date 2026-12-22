# Plano de Integração API Free Fire Community

## Objetivo Principal
Integrar a API do Free Fire Community (https://docs.freefirecommunity.com/) para buscar dados reais do perfil do jogador quando o ID for consultado.

## Etapas

### ✓ Etapa 1: Análise da Documentação
- [ ] Estudar endpoints disponíveis na API
- [ ] Identificar campos retornados (nome, nível, foto, banner, etc.)
- [ ] Verificar limites de rate limit
- [ ] Documentar chave API necessária

### ✓ Etapa 2: Criar Função Netlify
- [ ] Criar `netlify/functions/player-profile.mjs`
- [ ] Implementar chamada segura à API (chave em variável de ambiente)
- [ ] Tratar erros e validação de ID
- [ ] Testar localmente

### ✓ Etapa 3: Integrar no Frontend (verify.js)
- [ ] Modificar verify.js para chamar nova função
- [ ] Passar ID para resultado via sessionStorage ou URL
- [ ] Adicionar indicador de carregamento
- [ ] Tratar erros

### ✓ Etapa 4: Exibir Dados Reais (resultado/index.html)
- [ ] Receber dados da função
- [ ] Exibir banner real do jogador
- [ ] Exibir avatar real
- [ ] Exibir nome, ID, nível, curtidas, patente
- [ ] Adicionar selo oficial da Garena

### ✓ Etapa 5: Adicionar Selo da Garena
- [ ] Baixar/criar imagem do selo
- [ ] Integrar na página de resultado
- [ ] Posicionar corretamente

### ✓ Etapa 6: Testar
- [ ] Testar com IDs válidos
- [ ] Testar com IDs inválidos
- [ ] Testar mobile
- [ ] Testar desktop
- [ ] Verificar performance

### ✓ Etapa 7: Deploy
- [ ] Fazer push para o repositório
- [ ] Deploy no Netlify
- [ ] Configurar variáveis de ambiente
- [ ] Testar versão publicada

## Arquivos a Modificar
- `netlify/functions/player-profile.mjs` (NOVO)
- `site/verify/verify.js` (MODIFICAR)
- `site/verify/index.html` (PODE MODIFICAR)
- `site/verify/resultado/index.html` (MODIFICAR)
- `site/verify/verify.css` (PODE MODIFICAR)
- `package.json` (VERIFICAR dependências)

## Dados Necessários da API
```json
{
  "id": "ID do jogador",
  "nickname": "Nome",
  "level": "Nível",
  "headImg": "URL foto de perfil",
  "region": "Região",
  "likes": "Curtidas",
  "rank": "Patente",
  "bannerImage": "URL do banner"
}
```

## Status
Iniciado em 2026-12-22
