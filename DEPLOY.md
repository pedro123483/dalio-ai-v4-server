# 🚀 Guia de Deploy - Dalio AI v3 Server

## 📋 Pré-requisitos

- Node.js 20+
- pnpm (ou npm)
- Conta na Vercel

## 🏗️ Estrutura do Projeto

O projeto foi configurado para deploy na Vercel com a seguinte estrutura:

```
dalio-ai-v3-server/
├── src/                  # Código-fonte TypeScript
│   ├── index.ts         # Ponto de entrada (importa app.ts)
│   ├── app.ts           # Configuração do Express
│   ├── controllers/
│   ├── services/
│   ├── repositories/
│   ├── models/
│   ├── routes/
│   └── database/
├── dist/                # Arquivos compilados (gerados pelo build)
├── tsconfig.json        # Configuração TypeScript (rootDir: ./src)
├── package.json         # Scripts e dependências
└── vercel.json          # Configuração da Vercel
```

## 🔧 Configurações Importantes

### 1. **TypeScript Configuration** (`tsconfig.json`)

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ES2020",           // ES Modules
    "moduleResolution": "node",
    "outDir": "./dist",
    "rootDir": "./src",           // Achata o dist (sem subpasta src/)
    "baseUrl": "./src",
    "paths": {
      "@/*": ["./*"]              // Aliases resolvidos por tscpaths
    }
  }
}
```

### 2. **Package.json**

```json
{
  "type": "module",               // ES Modules habilitado
  "scripts": {
    "build": "tsc && tscpaths -p tsconfig.json -s ./src -o ./dist",
    "start": "node dist/index.js",
    "dev": "nodemon --exec \"node --loader ts-node/esm\" src/index.ts"
  }
}
```

### 3. **Imports com Extensão .js**

⚠️ **IMPORTANTE**: Quando usar ES modules com TypeScript, **todos os imports relativos devem incluir a extensão `.js`**, mesmo que os arquivos de origem sejam `.ts`:

```typescript
// ✅ CORRETO
import routes from './routes/routes.js';
import { sql } from './database/config.js';
import { UserProfile } from './models/UserProfile.js';

// ❌ ERRADO (causa ERR_MODULE_NOT_FOUND)
import routes from './routes/routes';
import { sql } from './database/config';
```

## 🧪 Testar Localmente

### 1. Instalar Dependências

```bash
pnpm install
```

### 2. Compilar o Projeto

```bash
pnpm run build
```

Isso irá:
- Compilar TypeScript para JavaScript (pasta `dist/`)
- Resolver aliases com `tscpaths`
- Estrutura achatada: `dist/index.js`, `dist/app.js`, etc.

### 3. Executar Localmente

```bash
pnpm run start
```

### 4. Testar Endpoint

```bash
curl http://localhost:3001/health
```

Resposta esperada:
```json
{
  "status": "ok",
  "timestamp": "2025-10-14T02:08:56.095Z",
  "service": "Dalio AI",
  "version": "2.1.0"
}
```

## 🌐 Deploy na Vercel

### Método 1: Via CLI

```bash
# Instalar Vercel CLI
npm i -g vercel

# Fazer login
vercel login

# Deploy
vercel --prod
```

### Método 2: Via Git (Recomendado)

1. **Commit e Push**

```bash
git add .
git commit -m "fix: configurar ES modules para deploy na Vercel"
git push origin main
```

2. **Configurar Vercel**

- Acesse [vercel.com](https://vercel.com)
- Conecte seu repositório GitHub
- A Vercel vai detectar automaticamente o projeto Node.js

3. **Variáveis de Ambiente**

Configure as seguintes variáveis no painel da Vercel:

```
HF_TOKEN=seu_token_huggingface
OPENAI_API_KEY=sua_api_key_openai
ELEVEN_LABS_API_KEY=sua_api_key_elevenlabs
VERIFY_TOKEN=seu_verify_token
WHATSAPP_TOKEN=seu_whatsapp_token
PHONE_NUMBER_ID=seu_phone_number_id
DATABASE_URL=sua_url_neon_database
```

4. **Deploy Automático**

A Vercel vai:
- Executar `pnpm install`
- Executar `pnpm run build`
- Fazer deploy dos arquivos em `dist/`

## 📝 Configuração do vercel.json

```json
{
  "version": 2,
  "buildCommand": "pnpm run build",
  "outputDirectory": "dist",
  "installCommand": "pnpm install",
  "builds": [
    {
      "src": "dist/index.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "dist/index.js"
    }
  ],
  "env": {
    "NODE_ENV": "production"
  }
}
```

## 🐛 Troubleshooting

### Erro: `ERR_MODULE_NOT_FOUND`

**Causa**: Imports relativos sem extensão `.js`

**Solução**: Adicionar `.js` em todos os imports relativos:

```typescript
// Antes
import routes from './routes/routes';

// Depois
import routes from './routes/routes.js';
```

### Erro: `Cannot find module 'dist/src/app.js'`

**Causa**: `rootDir` no `tsconfig.json` não está configurado corretamente

**Solução**: Garantir que `rootDir: "./src"` no `tsconfig.json`

### Build Funciona mas Deploy Falha

**Causa**: Estrutura de pastas diferente entre local e Vercel

**Solução**: 
1. Verificar que `dist/` está achatado (sem subpasta `src/`)
2. Limpar cache: `rm -rf dist && pnpm run build`
3. Testar localmente: `node dist/index.js`

## ✅ Checklist de Deploy

- [ ] Todos os imports relativos têm extensão `.js`
- [ ] `package.json` tem `"type": "module"`
- [ ] `tsconfig.json` tem `"rootDir": "./src"`
- [ ] `tsconfig.json` tem `"module": "ES2020"`
- [ ] `tscpaths` instalado como devDependency
- [ ] Build local funciona: `pnpm run build && pnpm run start`
- [ ] Endpoint `/health` responde corretamente
- [ ] Variáveis de ambiente configuradas na Vercel
- [ ] `.vercelignore` exclui arquivos desnecessários

## 📚 Recursos

- [Vercel Node.js Documentation](https://vercel.com/docs/functions/serverless-functions/runtimes/node-js)
- [TypeScript ES Modules](https://www.typescriptlang.org/docs/handbook/esm-node.html)
- [Node.js ES Modules](https://nodejs.org/api/esm.html)

---

**Última atualização**: 14 de Outubro de 2025

