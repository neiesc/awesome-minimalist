# Deploy como Subprojeto no edinei.dev

## 🎯 Estrutura

Este projeto é um **subpath** do domínio principal:

- **Domínio raiz:** https://edinei.dev (gerenciado separadamente)
- **Este projeto:** https://edinei.dev/project/awesome-minimalist/

## 📋 Como Funciona

1. Este repositório faz deploy para o branch `gh-pages`
2. O deploy coloca os arquivos em `project/awesome-minimalist/`
3. O site principal em `edinei.dev` serve todos os subpaths
4. Usa `keep_files: true` para não sobrescrever outros projetos

## 🚀 Setup Inicial

### 1. Habilitar GitHub Pages (uma única vez)

Acesse: https://github.com/neiesc/awesome-minimalist/settings/pages

Configure:
- **Source:** Deploy from a branch
- **Branch:** gh-pages
- **Folder:** / (root)

### 2. Fazer o Primeiro Deploy

```bash
git add .
git commit -m "Configure build workflow"
git push origin main
```

O GitHub Actions vai:
1. Fazer build do Astro
2. Criar/atualizar o branch `gh-pages`
3. Colocar os arquivos em `project/awesome-minimalist/`

## 📂 Estrutura do Branch gh-pages

```
gh-pages/
├── project/
│   └── awesome-minimalist/
│       ├── index.html
│       ├── contributing/
│       ├── favicon.svg
│       ├── logo.svg
│       └── ...
└── (outros projetos ficam preservados)
```

## 🔧 Arquivos Importantes

- `.github/workflows/deploy.yml` - Build e deploy automático
- `page/astro.config.mjs` - Configuração com base path
- `page/public/.nojekyll` - Desabilita Jekyll

## 🌐 URLs

- **Produção:** https://edinei.dev/project/awesome-minimalist/
- **GitHub Repo:** https://github.com/neiesc/awesome-minimalist
- **GitHub Actions:** https://github.com/neiesc/awesome-minimalist/actions
- **Branch gh-pages:** https://github.com/neiesc/awesome-minimalist/tree/gh-pages

## 🧪 Desenvolvimento Local

```bash
cd page
npm run dev
```

Acesse: http://localhost:4321/project/awesome-minimalist/

## 🔄 Atualizar o Site

Toda vez que você fizer push para `main`, o GitHub Actions vai:
1. Fazer build automaticamente
2. Atualizar o branch `gh-pages`
3. O site será atualizado em alguns segundos

```bash
# Faça suas mudanças...
git add .
git commit -m "Descrição das mudanças"
git push origin main
```

## 📊 Monitorar Deploy

Acompanhe o progresso em:
https://github.com/neiesc/awesome-minimalist/actions

## ⚙️ Configuração do Domínio Principal

**Nota:** A configuração DNS do `edinei.dev` é feita no repositório/projeto principal.

Se você controla o domínio raiz, certifique-se de que:
1. O CNAME está configurado no projeto raiz (não aqui)
2. O DNS aponta para os IPs do GitHub Pages
3. Este projeto apenas adiciona arquivos ao subpath

## 🔍 Troubleshooting

### Site não carrega
- Verifique se o GitHub Pages está habilitado
- Confirme que o branch `gh-pages` foi criado
- Aguarde 1-2 minutos após o deploy

### Assets 404
- Verifique o `base` path no `astro.config.mjs`
- Deve ser: `/project/awesome-minimalist`

### Deploy falha
- Verifique os logs do GitHub Actions
- Certifique-se de que o build local funciona: `npm run build`

### Conflito com outros projetos
- O workflow usa `keep_files: true`
- Cada projeto deve ter seu próprio `destination_dir`
- Este projeto usa: `project/awesome-minimalist`

## 🛡️ Importante

- **Não** adicione arquivo CNAME neste projeto
- **Não** configure DNS específico para este repo
- **Não** use `destination_dir` que conflite com outros projetos
- O domínio raiz gerencia o CNAME global
