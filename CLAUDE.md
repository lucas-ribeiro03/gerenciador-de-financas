# Finance SaaS

Sistema web de controle financeiro pessoal desenvolvido para estudo de arquitetura, testes automatizados, boas práticas de desenvolvimento e construção de um produto SaaS real para portfólio.

---

# Objetivo do Projeto

Construir uma aplicação que demonstre:

- Arquitetura escalável
- Separação de responsabilidades
- Testes automatizados
- Server Actions
- Modelagem de dados
- Design system consistente
- Código próximo de ambiente real de produção

---

# Filosofia de Desenvolvimento

Este projeto seguirá a abordagem:

## TDD (Test Driven Development)

Toda feature seguirá o fluxo:

```txt
1. Escrever teste
2. Rodar teste → ele deve falhar (RED)
3. Implementar o mínimo necessário
4. Rodar teste → ele deve passar (GREEN)
5. Refatorar se necessário
6. Rodar os testes novamente
```

### Explicação

**RED**

Você escreve um teste para um comportamento que ainda não existe.

Exemplo:

> "deve calcular o saldo corretamente"

Como a implementação ainda não existe, o teste deve falhar.

---

**GREEN**

Você implementa o mínimo necessário para o teste passar.

---

**REFACTOR**

Com tudo funcionando, você melhora:

- nomes
- legibilidade
- duplicações
- organização

Sem alterar comportamento.

---

## Regra principal

> Nenhuma regra de negócio será implementada antes de existir um teste cobrindo seu comportamento.

---

# Regras Operacionais da IA

## Ordem obrigatória de desenvolvimento

Toda implementação deve seguir:

```txt
1. Criar teste
2. Executar teste
3. Confirmar falha esperada
4. Implementar o mínimo necessário
5. Executar testes novamente
6. Refatorar se necessário
7. Só então seguir para próxima feature
```

Nunca implementar código sem teste anterior.

---

## Regra de geração de arquivos

Antes de gerar qualquer código, sempre informar:

- arquivo que será criado
- responsabilidade do arquivo
- dependências utilizadas
- testes relacionados

Só depois gerar o código.

---

## Regra de alterações

Nunca sobrescrever arquivos existentes sem explicar:

- o que mudou
- por que mudou
- impacto nas features existentes

---

## Regra de commits

Sempre quando for pedido para commitar algo, usar as regras abaixo como prefixo.

- feat: Introduz uma nova funcionalidade (equivale ao minor no versionamento semântico).
- fix: Corrige um bug (equivale ao patch no versionamento semântico).
- docs: Alterações apenas na documentação, como README ou comentários.
- style: Mudanças de formatação, ponto e vírgula, espaços, que não afetam a lógica.
- refactor: Alterações de código que não corrigem bugs nem adicionam funcionalidades (melhoria estrutural).
- perf: Alterações visando melhoria de desempenho.
- test: Adição ou correção de testes existentes.
- chore: Tarefas de manutenção, atualização de dependências ou build, sem alterar o código fonte.
- build: Mudanças no sistema de build ou dependências externas.
- ci: Alterações nos arquivos de configuração de Integração Contínua (CI).

Nunca commitar todos os arquivos de uma vez, sempre passar em todos os arquivos que estejam marcados como UNTRACKED ou MODIFIED, e ver quais foram as mudanças feitas neles.

Nunca dar push, sempre perguntar antes.

---

# Stack

## Core

- Next.js (App Router + Server Components + Server Actions)
- TypeScript

---

## UI

- Tailwind CSS
- shadcn/ui
- Lucide React
- next-themes
- Sonner

---

## Formulários

- React Hook Form
- Zod
- @hookform/resolvers

---

## Banco de Dados

- PostgreSQL
- Prisma ORM

---

## Autenticação

- Auth.js
- bcryptjs

---

## Gráficos

- Recharts

---

## Datas

- date-fns

---

## Testes

- Vitest
- Testing Library
- jsdom

---

## Environment Validation

- @t3-oss/env-nextjs

---

## Formatação

- Prettier
- prettier-plugin-tailwindcss

---

# Arquitetura

Fluxo padrão:

```txt
UI
↓
Server Action
↓
Validação
↓
Service
↓
Prisma
↓
PostgreSQL
```

---

# Responsabilidades

## UI

Responsável por:

- renderização
- inputs
- experiência do usuário
- formulários

Nunca deve:

- falar com banco
- conter regra de negócio crítica

---

## Server Actions

Responsável por:

- segurança
- sessão
- validação
- orquestração

Exemplo:

- validar usuário logado
- validar schema
- chamar service
- revalidar páginas

Nunca deve:

- fazer query Prisma diretamente

---

## Services

Responsável por:

- regras de negócio
- persistência
- comunicação com banco

Exemplo:

- criar usuário
- criar transação
- atualizar transação
- buscar categorias

Nunca deve:

- conhecer UI
- fazer redirect
- mostrar toast

---

## Lib

Responsável por:

- helpers
- funções puras
- cálculos
- formatações

Exemplo:

- cálculo de saldo
- agrupamentos
- histórico financeiro

---

# Instalação

## Criar projeto

```bash
npx create-next-app@latest finance-saas
```

---

## Dependências

```bash
npm install next-auth bcryptjs prisma @prisma/client react-hook-form zod @hookform/resolvers recharts date-fns next-themes lucide-react clsx tailwind-merge sonner @t3-oss/env-nextjs
```

---

## Dependências de desenvolvimento

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom prettier prettier-plugin-tailwindcss
```

---

## shadcn

```bash
npx shadcn@latest init
```

---

# Estrutura de Pastas

> O projeto não utilizará `src/`.  
> Toda estrutura ficará na raiz do projeto.

```txt
app/
│
├── (public)/
├── (private)/
│
components/
├── ui/
├── forms/
├── charts/
└── layout/

actions/
├── auth/
└── transaction/

services/
├── user/
├── category/
└── transaction/

schemas/

lib/

providers/

prisma/

tests/

types/

auth.ts
env.ts
middleware.ts
```

---

# Arquivos de Configuração

## TypeScript

Arquivo:

```txt
tsconfig.json
```

Responsável por:

- strict mode
- aliases
- type safety

---

## Prettier

Arquivo:

```txt
.prettierrc
```

Configuração:

```json
{
  "semi": true,
  "singleQuote": false,
  "plugins": ["prettier-plugin-tailwindcss"]
}
```

---

## ESLint

Arquivo:

```txt
eslint.config.mjs
```

Utilizar padrão do Next.js.

---

## Environment Validation

Arquivo:

```txt
env.ts
```

---

## Prisma

Arquivos:

```txt
prisma/schema.prisma
prisma/seed.ts
```

---

## Auth

Arquivo:

```txt
auth.ts
```

---

## Testes

Arquivos:

```txt
vitest.config.ts
tests/setup.ts
```

---

## Utils

Arquivo:

```txt
lib/utils.ts
```

---

## Date Helpers

Arquivo:

```txt
lib/date.ts
```

---

## Financial Helpers

Arquivo:

```txt
lib/financial.ts
```

---

# Design System

## Global Styles

Arquivo:

```txt
app/globals.css
```

---

## Regra obrigatória

Toda identidade visual do projeto deve ser configurada dentro de:

```txt
app/globals.css
```

Usando CSS Variables.

---

## Variáveis obrigatórias

```css
:root {
  --background: ;
  --foreground: ;

  --card: ;
  --card-foreground: ;

  --primary: ;
  --primary-foreground: ;

  --success: ;
  --success-foreground: ;

  --danger: ;
  --danger-foreground: ;

  --muted: ;
  --muted-foreground: ;

  --border: ;
  --input: ;
  --ring: ;
}
```

Também configurar dark mode.

---

## Paleta oficial

### Primary

Azul

Usado para:

- botões
- links
- ações principais

---

### Success

Verde

Usado para:

- ganhos

---

### Danger

Vermelho

Usado para:

- gastos

---

### Base

Zinc / Neutral

Usado para:

- backgrounds
- cards
- textos secundários

---

## Radius

```txt
rounded-2xl
```

---

## Padding

```txt
p-6
```

---

## Container

```txt
max-w-7xl mx-auto px-6 py-6
```

---

## Gaps

### Sections

```txt
gap-6
```

### Forms

```txt
gap-4
```

---

# Banco de Dados

## Users

| Campo        | Tipo     |
| ------------ | -------- |
| id           | uuid     |
| name         | string   |
| email        | string   |
| passwordHash | string   |
| createdAt    | datetime |

---

## Categories

| Campo | Tipo   |
| ----- | ------ |
| id    | uuid   |
| name  | string |
| type  | enum   |

---

## Transactions

| Campo       | Tipo     |
| ----------- | -------- |
| id          | uuid     |
| userId      | uuid     |
| categoryId  | uuid     |
| type        | enum     |
| amount      | decimal  |
| date        | datetime |
| description | nullable |
| createdAt   | datetime |
| updatedAt   | datetime |

---

# Categorias Seed

## EXPENSE

- Moradia
- Alimentação
- Transporte
- Lazer
- Outros

---

## INCOME

- Salário
- Extra
- Outros

---

# Features

## Autenticação

### Cadastro

Campos:

- Nome
- Email
- Senha

---

### Login

Campos:

- Email
- Senha

---

### Logout

Sessão persistida via Auth.js.

---

# Dashboard

## Cards

- Saldo atual
- Total de ganhos
- Total de gastos

---

## Gráficos

### Pizza

- Gastos por categoria
- Ganhos por categoria

### Linha

- Evolução do saldo

---

# Transações

## Criar

Campos:

- Tipo
- Categoria
- Valor
- Data
- Descrição opcional

---

## Listar

Tabela contendo:

- Tipo
- Categoria
- Valor
- Data

---

## Visualizar

Modal com detalhes.

---

## Editar

---

## Excluir

---

# Navegação

## Público

### Login

```txt
/login
```

### Cadastro

```txt
/register
```

---

## Privado

### Dashboard

```txt
/dashboard
```

### Transações

```txt
/transactions
```

### Nova transação

```txt
/transactions/new
```

### Configurações

```txt
/settings
```

---

# Server Actions

## Auth

### Register

Arquivo:

```txt
actions/auth/register.ts
```

---

## Transactions

### Create

Arquivo:

```txt
actions/transaction/create-transaction.ts
```

### Update

Arquivo:

```txt
actions/transaction/update-transaction.ts
```

### Delete

Arquivo:

```txt
actions/transaction/delete-transaction.ts
```

---

# Leitura de Dados

Leitura será feita com:

## Server Components + Services

Exemplo:

```ts
const transactions = await getUserTransactions(userId);
```

Sem:

- REST API interna
- fetch interno
- route handlers

---

# Estratégia de Cálculo

O dashboard será calculado no frontend.

Fluxo:

```txt
Server Component busca transações
↓
Frontend recebe transactions[]
↓
Funções puras processam
```

Gerando:

- totalIncome
- totalExpense
- balance
- expensesByCategory
- incomeByCategory
- balanceOverTime

---

# Estratégia de Testes

## Regra Principal

Nenhuma função será criada antes do teste.

---

## Ordem de implementação

### Fase 1

#### lib/financial.ts

Testar:

- saldo
- agrupamentos
- histórico

Depois implementar.

---

### Fase 2

#### Services

Testar:

- create user
- create transaction
- update transaction
- delete transaction

Depois implementar.

---

### Fase 3

#### Server Actions

Testar:

- autenticação
- sessão
- validação
- fluxo

Depois implementar.

---

# Formatação

## Moeda

```txt
R$ 1.500,00
```

---

## Data

```txt
dd/MM/yyyy
```

Exemplo:

```txt
07/05/2026
```

---

# Fora do Escopo do MVP

Não será implementado agora:

- Login com Google
- Categorias customizadas
- TanStack Query
- Zustand
- Redux
- Export PDF
- Export CSV
- Integração bancária
- Metas financeiras
- Painel admin
- Mobile-first

---

# Roadmap

## Fase 1

- Setup
- Configurações
- Banco
- Seeds
- Test setup

---

## Fase 2

- Auth
- Testes
- Implementação

---

## Fase 3

- CRUD
- Testes
- Implementação

---

## Fase 4

- Dashboard
- Gráficos
- Testes

---

## Fase 5

- Refino visual
- Testes finais
- Deploy
