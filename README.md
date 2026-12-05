<div align="center">

# 💰 GP Finanças

**API REST para gestão financeira pessoal com suporte a MEI** — separação entre movimentações pessoais (PF) e do negócio (PJ), controle de receitas e despesas, orçamentos por categoria, dashboards analíticos e exportação de relatórios em PDF/CSV.

Construída com as decisões de segurança e organização que um sistema financeiro real exige: autenticação via JWT + cookies HTTP-only, rate limiting e documentação interativa via Swagger.

![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Render](https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=white)
![Jest](https://img.shields.io/badge/Jest-C21325?style=for-the-badge&logo=jest&logoColor=white)
![Swagger](https://img.shields.io/badge/Swagger-85EA2D?style=for-the-badge&logo=swagger&logoColor=black)

[![Node.js CI](https://github.com/elisangelaprins/gp-financas/actions/workflows/ci.yml/badge.svg)](https://github.com/elisangelaprins/gp-financas/actions)
&nbsp;•&nbsp;
**📖 [Documentação Interativa — Swagger UI (Live)](https://gp-financas.onrender.com/api-docs)** &nbsp;•&nbsp; **🩺 [Status da API — Health Check (Render)](https://gp-financas.onrender.com)**

[Funcionalidades](#-funcionalidades) • [Segurança](#-segurança) • [Como Rodar](#️-como-rodar-localmente) • [Documentação da API](#-documentação-interativa-swagger) • [Testes](#-testes)

</div>

---

> 🚀 **Status:** API REST 100% funcional, testada (44/44 testes), containerizada com **Docker** (multi-stage build), validada via **CI no GitHub Actions** (lint, build, testes com MongoDB isolado e build Docker) e publicada na nuvem (**Render**).
>
> 💡 **Nota sobre a Demo ao Vivo (Render):**
> - **Cadastro e Login imediatos:** você pode criar uma conta em `/api/auth/register` e fazer login na hora em `/api/auth/login` diretamente pelo [Swagger Interativo](https://gp-financas.onrender.com/api-docs).
> - **Cold Start:** por estar no plano gratuito do Render, a primeira requisição após inatividade pode levar de **30 a 50 segundos** até o container iniciar.
> - **E-mails:** o fluxo de recuperação de senha (`forgot-password`) envia os e-mails para uma caixa de entrada de testes (Mailtrap).

## 🎯 Sobre o Projeto

O GP Finanças resolve um problema real: organizar receitas, despesas e metas de orçamento de forma simples, com relatórios exportáveis para análise fora da plataforma. O projeto foi construído do zero para praticar decisões de arquitetura comuns em produtos financeiros reais, separação clara de camadas, autenticação segura, tratamento de erros centralizado, proteção contra abuso de requisições e documentação interativa da API.

## ✨ Funcionalidades

| Módulo | O que faz |
|---|---|
| 🔐 **Autenticação** | Registro, login/logout (JWT em cookie `httpOnly`) e redefinição de senha por e-mail com token expirável |
| 💸 **Transações** | CRUD de receitas/despesas com categoria, forma de pagamento e perfil PF/PJ |
| 🏷️ **Categorias** | Categorias personalizadas por usuário + categorias padrão do sistema |
| 🎯 **Orçamentos** | Metas de gasto por categoria/mês, com cálculo automático de percentual utilizado |
| 📊 **Dashboard** | Resumo geral, totais por categoria, top 5 despesas e tendência mensal |
| 📁 **Exportações** | Relatórios em **CSV** (compatível com Excel) e **PDF** (extrato formatado com totais) |
| 📖 **Documentação** | Swagger/OpenAPI interativo disponível em `/api-docs`, com todas as 24 rotas mapeadas |

## 🔒 Segurança

- **JWT em cookie `httpOnly`**, com `sameSite: 'lax'` e `secure` ativado em produção, ao invés de armazenar o token em `localStorage` (mitiga XSS e CSRF)
- **Helmet** ativado globalmente, aplicando headers HTTP de segurança recomendados
- **Hash de senha com bcrypt** (nunca armazenada em texto plano)
- **Validação de senha forte** via regex: mínimo 8 caracteres, exigindo maiúscula, minúscula, número e caractere especial
- **Proteção contra user enumeration no reset de senha**: o endpoint `/api/auth/forgot-password` sempre retorna a mesma mensagem genérica, independentemente de o e-mail estar cadastrado ou não (no `/register`, o retorno explícito de e-mail já cadastrado foi mantido como trade-off de usabilidade/UX)
- **Rate limiting diferenciado**: limite mais restritivo nas rotas de autenticação (10 req/min) do que nas demais rotas da API (50 req/5min), reduzindo a superfície de ataques de força bruta
- **CORS restrito por ambiente**: em produção, aceita apenas as origens autorizadas (`FRONTEND_URL` e a própria URL do serviço no Render via `RENDER_EXTERNAL_URL` / `BACKEND_URL`, permitindo o uso do Swagger interativo na demo ao vivo); em desenvolvimento, libera as portas locais comuns

## 🛠️ Tecnologias Utilizadas

- **Node.js** + **Express** (TypeScript)
- **Prisma ORM** com **MongoDB**
- **Zod** para validação de schemas e dados de entrada
- **JWT** + Cookies HTTP-only para autenticação
- **bcryptjs** para hash de senhas
- **Helmet** para headers de segurança HTTP
- **PDFKit** para geração de relatórios em PDF
- **Nodemailer** para envio de e-mails
- **express-rate-limit** para proteção contra abuso de requisições
- **Swagger (OpenAPI 3.0)** para documentação interativa da API
- **Jest** + **Supertest** para testes automatizados

## ⚙️ Como Rodar Localmente

**Pré-requisitos:** Node.js 20+, uma instância MongoDB ([Atlas](https://www.mongodb.com/atlas) funciona bem) e uma conta SMTP de testes (recomendado: [Mailtrap](https://mailtrap.io)).

```bash
# Clone o repositório
git clone https://github.com/elisangelaprins/gp-financas.git
cd gp-financas/backend

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env
# edite o .env com suas credenciais (veja tabela abaixo)

# Gere o Prisma Client e popule as categorias padrão do sistema
npx prisma generate
npm run seed

# Inicie o servidor em modo desenvolvimento
npm run dev
```

O servidor sobe em `http://localhost:3000`.

**Alternativa com Docker Compose** (a partir da raiz do repositório, após criar o `backend/.env`):

```bash
docker compose up --build
```

<details>
<summary><strong>📋 Variáveis de ambiente necessárias</strong></summary>

<br>

| Variável | Descrição |
|---|---|
| `DATABASE_URL` | String de conexão do MongoDB |
| `JWT_SECRET` | Chave secreta para assinatura dos tokens JWT |
| `PORT` | Porta do servidor (padrão: 3000) |
| `SMTP_HOST` / `SMTP_PORT` | Host e porta do provedor SMTP |
| `SMTP_USER` / `SMTP_PASS` | Credenciais do provedor SMTP |
| `EMAIL_FROM` | Remetente exibido nos e-mails enviados |
| `FRONTEND_URL` | URL usada para montar o link de redefinição de senha e liberada no CORS em produção |
| `NODE_ENV` | *(Opcional)* Ambiente de execução (`development`, `production` ou `test`) |
| `BACKEND_URL` / `RENDER_EXTERNAL_URL` | *(Opcionais)* URL pública da própria API em produção (liberada no CORS para uso do Swagger UI ao vivo) |

Veja o formato completo em [`backend/.env.example`](./backend/.env.example).

</details>

## 📖 Documentação Interativa (Swagger)

Com o servidor rodando, a documentação completa da API está disponível em:

```
http://localhost:3000/api-docs
```

Todas as **24 rotas** da API estão mapeadas com parâmetros, exemplos de corpo de requisição e possíveis respostas, organizadas por módulo (Autenticação, Transações, Categorias, Orçamentos, Dashboard e Exportação). É possível testar as requisições diretamente pela interface do Swagger UI.

<p align="center">
    <img src="./backend/docs/images/swagger-ui.png" alt="Swagger UI" width="700" />
</p>

## 🧪 Testes

```bash
cd backend
npm test
```

**✅ 44/44 testes passando (100%)** — suíte automatizada com **Jest + Supertest** cobrindo:

- Fluxos de autenticação (registro, login, credenciais inválidas → 401, e-mail duplicado → 409, reset de senha com token válido/expirado e proteção contra user enumeration)
- CRUD completo de transações (com paginação e filtros), categorias e orçamentos
- Isolamento de dados entre usuários (usuário A bloqueado com 403 ao tentar editar/excluir transações, categorias ou orçamentos do usuário B)
- Validação de entradas inválidas (ID malformado, enum inválido, valores negativos e mês fora de 1–12 → 400)
- Regras de negócio (orçamento duplicado → 409, exclusão de categoria padrão → 403)
- Acesso negado sem autenticação (401) nos módulos de transações, dashboard e exportação
- Exportação de relatórios em CSV e PDF

Cada módulo cria e limpa seus próprios dados de teste automaticamente (`beforeAll`/`afterAll`), sem deixar registros residuais no banco.

<p align="center">
    <img src="./backend/docs/images/tests-passing.png" alt="Testes Jest Passando" width="650" />
</p>

## 📮 Testando a API (Postman)

Uma coleção completa está disponível em [`backend/GP - Finanças.postman_collection.json`](./backend/GP%20-%20Finanças.postman_collection.json), organizada nos 6 módulos da API: Autenticação (incluindo redefinição de senha), Categorias, Transações, Orçamentos, Dashboard e Exportação de Relatórios.

Basta importar no Postman e configurar a variável `baseUrl` (padrão: `http://localhost:3000`).

## 📄 Principais Endpoints

<details>
<summary><strong>Ver tabela completa de rotas</strong></summary>

<br>

| Método | Rota | Descrição | Autenticado |
|--------|------|-----------|:---:|
| POST | `/api/auth/register` | Cadastrar usuário | ❌ |
| POST | `/api/auth/login` | Login | ❌ |
| POST | `/api/auth/logout` | Logout (limpa cookie `httpOnly`) | ❌ |
| POST | `/api/auth/forgot-password` | Solicitar redefinição de senha | ❌ |
| POST | `/api/auth/reset-password` | Redefinir senha com token | ❌ |
| GET | `/api/auth/verify` | Verificar sessão autenticada | ✅ |
| GET | `/api/transactions` | Listar transações | ✅ |
| POST | `/api/transactions` | Criar transação | ✅ |
| PUT | `/api/transactions/:id` | Atualizar transação | ✅ |
| DELETE | `/api/transactions/:id` | Excluir transação | ✅ |
| GET | `/api/categories` | Listar categorias | ✅ |
| POST | `/api/categories` | Criar categoria | ✅ |
| PUT | `/api/categories/:id` | Atualizar categoria | ✅ |
| DELETE | `/api/categories/:id` | Excluir categoria | ✅ |
| GET | `/api/budgets` | Listar orçamentos | ✅ |
| POST | `/api/budgets` | Criar orçamento | ✅ |
| PUT | `/api/budgets/:id` | Atualizar orçamento | ✅ |
| DELETE | `/api/budgets/:id` | Excluir orçamento | ✅ |
| GET | `/api/dashboard/summary` | Resumo geral | ✅ |
| GET | `/api/dashboard/by-category` | Totais por categoria | ✅ |
| GET | `/api/dashboard/top-expenses` | Top 5 maiores despesas | ✅ |
| GET | `/api/dashboard/monthly-trend` | Tendência mensal | ✅ |
| GET | `/api/export/csv` | Exportar transações (CSV) | ✅ |
| GET | `/api/export/pdf` | Exportar transações (PDF) | ✅ |

> Documentação completa e interativa de cada rota disponível em [`/api-docs`](#-documentação-interativa-swagger).

</details>

## 🗂️ Estrutura do Projeto

<details>
<summary><strong>Ver árvore de diretórios</strong></summary>

<br>

```
gp-financas/
├── backend/
│   ├── src/
│   │   ├── config/          # Conexão com Prisma/MongoDB
│   │   ├── controllers/     # Regras de negócio de cada módulo
│   │   ├── docs/
│   │   │   └── swagger.yaml # Especificação OpenAPI da API
│   │   ├── middlewares/     # Autenticação, rate limiting e tratamento de erros
│   │   ├── routes/          # Definição das rotas da API
│   │   ├── services/        # Envio de e-mail (Nodemailer)
│   │   ├── utils/           # Schemas de validação (Zod) e helpers de autenticação, CSV e PDF
│   │   └── index.ts         # Ponto de entrada da aplicação
│   ├── prisma/
│   │   ├── schema.prisma    # Modelagem do banco de dados
│   │   └── seed.ts          # Seed das categorias padrão do sistema
│   ├── tests/
│   │   ├── auth.test.ts
│   │   ├── transactions.test.ts
│   │   ├── categories.test.ts
│   │   ├── budgets.test.ts
│   │   ├── dashboard.test.ts
│   │   ├── export.test.ts
│   │   └── helpers/
│   │       └── auth.helper.ts # Helper de criação/limpeza de usuário de teste
│   ├── Dockerfile
│   └── .env.example
└── docker-compose.yml
```

</details>

## 🧠 Decisões Técnicas e de Escopo

- **Escopo focado em Back-end (`/api-docs` como interface):** O repositório é dedicado exclusivamente à arquitetura e engenharia da API REST. Toda a exploração e validação dos endpoints pode ser feita visualmente pela interface interativa do **Swagger UI** (`/api-docs`) ou pela coleção do **Postman**.
- **Valores monetários em `Float` (Trade-off documentado):** Os campos de valor (`amount` e `amountLimit`) utilizam `Float` no Prisma/MongoDB para simplificar a serialização direta em JSON e as operações nativas de agregação (`_sum`) no dashboard, com arredondamento controlado na aplicação (`.toFixed(2)`). Em um cenário de core bancário em produção, a evolução natural mapeada é armazenar os valores em **centavos como inteiros (`Int`)**, eliminando qualquer imprecisão de ponto flutuante (IEEE 754).
- **Segurança de Tokens (JWT em Cookie `httpOnly` + Reset com SHA-256):** O token de sessão trafega apenas em cookie `httpOnly` (inacessível via JavaScript no navegador), enquanto o token temporário de recuperação de senha tem apenas seu hash **SHA-256** persistido no banco, garantindo que um eventual acesso de leitura ao banco não exponha tokens válidos.
- **Testes no CI com MongoDB isolado:** O pipeline do GitHub Actions sobe um container MongoDB em modo *Replica Set* exclusivo para cada execução (além de validar `eslint` e build TypeScript), sem depender nem poluir o banco de dados da demo.

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](./LICENSE) para mais detalhes.

## 👤 Autor

Desenvolvido por **Elisangela Prins** como projeto de portfólio.

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/elisangelaprins)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/elisangela-prins)
