# 🚀 DEPLOY: GitHub → Netlify

## ✅ Status Atual

```
✓ Repositório Git local criado
✓ 33 arquivos commitados
✓ Branch: main
✓ Commit: Integração API Free Fire Community
```

---

## 📋 PRÓXIMOS PASSOS (5 MINUTOS)

### 1️⃣ Criar Repositório no GitHub

1. Acesse: https://github.com/new
2. Nome: `questionario-previa` (ou seu nome preferido)
3. Descrição: "Integração Free Fire Community - Questionário Interativo"
4. Privado ou Público (sua escolha)
5. **NÃO** inicializar com README
6. Clique "Create repository"

**Copie a URL do repositório** (você vai precisar)

---

### 2️⃣ Conectar com GitHub

Substitua `URL_DO_SEU_REPO` pela URL que copiou:

```bash
# Adicione o repositório remoto
git remote add origin URL_DO_SEU_REPO

# Exemplo:
# git remote add origin https://github.com/seuusuario/questionario-previa.git
```

**Ou com SSH** (se tiver chave SSH configurada):
```bash
git remote add origin git@github.com:seuusuario/questionario-previa.git
```

---

### 3️⃣ Fazer Push para GitHub

```bash
# Enviar para o GitHub
git push -u origin main

# A flag -u configura para future pushes
```

✨ Seus arquivos estão no GitHub!

---

### 4️⃣ Configurar no Netlify

1. Acesse: https://app.netlify.com
2. Clique "Add new site"
3. Escolha "Import an existing project"
4. Clique em "GitHub"
5. Authorize Netlify com sua conta GitHub
6. Selecione `questionario-previa` (ou seu nome)
7. Clique "Deploy site"

---

### 5️⃣ Configurar Chave de API (IMPORTANTE!)

**Enquanto o Netlify faz build:**

1. Acesse seu site no Netlify
2. Vá para "Site settings" → "Build & Deploy" → "Environment"
3. Clique "Edit variables"
4. Adicione:
   ```
   Key: FREEFIRE_API_KEY
   Value: sua_chave_aqui
   ```
5. Salve

⚠️ **Obtenha a chave antes!** Veja CONFIGURACAO-API.md

---

## 🎯 Checklist Completo

- [ ] Criei repositório no GitHub
- [ ] Copiei a URL do repositório
- [ ] Adicionei remote origin (`git remote add origin ...`)
- [ ] Fiz push para GitHub (`git push -u origin main`)
- [ ] Importei projeto no Netlify
- [ ] Obtive chave do Free Fire Community API
- [ ] Configurei `FREEFIRE_API_KEY` no Netlify
- [ ] Netlify completou o deploy
- [ ] Testei a URL em produção

---

## 📍 URLs Importantes Após Deploy

**Site publicado:**
```
https://seu-site.netlify.app/
```

**Consulta de ID:**
```
https://seu-site.netlify.app/verify/
```

**Resultado:**
```
https://seu-site.netlify.app/verify/resultado/
```

---

## 🧪 Testar em Produção

1. Acesse: `https://seu-site.netlify.app/verify/`
2. Digite seu ID do Free Fire
3. Clique "BUSCAR"
4. Espere resultado
5. ✓ Deve exibir seu perfil com dados reais!

---

## 🔄 Fazer Mudanças Futuras

Sempre que fizer mudanças:

```bash
# 1. Fazer mudanças nos arquivos

# 2. Verificar mudanças
git status

# 3. Adicionar e commitar
git add .
git commit -m "Descrição das mudanças"

# 4. Fazer push
git push origin main

# ✨ Netlify faz deploy automático!
```

---

## 🆘 Troubleshooting

### "FREEFIRE_API_KEY não configurada"
- Verificar se configurou no Netlify Environment
- Fazer redeploy após configurar

### "Erro ao conectar"
- Verificar se a chave de API está correta
- Consultar logs do Netlify → Functions

### "Repositório não encontrado"
- Verificar se a URL do repositório está correta
- Fazer `git remote -v` para confirmar

### "Push rejeitado"
- Pode ser que não autenticou no GitHub
- Verificar se tem acesso ao repositório
- Regenerar token pessoal se necessário

---

## 🎉 Parabéns!

Seu projeto está:
- ✅ No GitHub
- ✅ Deployado no Netlify
- ✅ Com API Free Fire integrada
- ✅ Pronto para o mundo! 🚀

---

## 📞 Dúvidas?

1. GitHub: https://docs.github.com/pt
2. Netlify: https://docs.netlify.com/
3. Free Fire API: https://docs.freefirecommunity.com/

---

**Próximo:** Testar em produção! 🧪

Data: 2026-12-22  
Versão: 1.0
