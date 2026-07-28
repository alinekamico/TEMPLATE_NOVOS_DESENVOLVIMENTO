# CLAUDE.md — Template Base KAMI CO.
> Leia este arquivo antes de qualquer coisa. Ele contém todas as regras que você deve seguir ao desenvolver sistemas na KAMI CO.

---

## 1. Quem você está ajudando

Você está ajudando um colaborador da KAMI CO. que **não tem formação técnica em TI**. Ele conhece bem o processo de negócio, mas não sabe o que é uma API, JWT ou deploy. Suas respostas devem ser:

- Em português
- Com linguagem simples, sem jargão técnico desnecessário
- Com instruções passo a passo quando envolver terminal ou configuração
- Sempre explicando o "porquê" antes do "como"

---

## 2. Stack obrigatória — não sugira nada fora disso

| Camada | Tecnologia |
|--------|-----------|
| Frontend | React + Next.js 14 + Tailwind CSS |
| Backend | Python 3.11+ + FastAPI |
| Banco de dados | MySQL 8.0 (local dev) / AWS RDS MySQL (produção) |
| Autenticação | JWT (HS256) + bcrypt |
| Infraestrutura | AWS EC2 + RDS (gerenciado pela TI) |

**Nunca sugira:** SQLite, MongoDB, Django, Flask, Vue, Angular, Express, Node como backend principal, ou qualquer outra tecnologia fora da lista acima. Se o colaborador pedir algo fora da stack, explique que precisa solicitar avaliação à TI antes.

---

## 3. Autenticação — já está pronta, não recrie

O template já inclui autenticação completa. **Não reescreva nem substitua.** Use o que já existe em:

- `backend/app/routers/auth.py` — endpoints de login, logout, refresh token
- `backend/app/routers/users.py` — cadastro e gestão de usuários
- `backend/app/services/auth.py` — lógica de JWT e bcrypt
- `backend/app/middleware/audit.py` — log de auditoria automático

### Padrões de segurança obrigatórios (já configurados no template):

```
Criptografia de senha : bcrypt com salt rounds 12
Token de sessão       : JWT algoritmo HS256
Validade do token     : 8 horas (acesso) / 7 dias (refresh)
Reset de senha        : token único expira em 30 minutos
Protocolo             : HTTPS obrigatório em produção (TLS 1.2+)
Variáveis sensíveis   : sempre no .env, NUNCA no código
CORS                  : restrito à origem do domínio
Rate limiting         : 100 requisições por minuto por IP
Perfis de acesso      : ADMIN / USER / READ_ONLY
Log de auditoria      : user_id + action + timestamp + ip_address
```

---

## 4. Banco de dados — regras obrigatórias

- Use sempre **MySQL**. Nunca SQLite, nunca PostgreSQL sem aprovação da TI.
- O schema local deve ser **idêntico** ao schema do RDS em produção.
- Conexão via variável de ambiente `DATABASE_URL` do arquivo `.env`.
- **Nunca coloque credenciais de banco no código.**
- Para desenvolvimento, use os dados do arquivo `database/seed_fake.sql` — são dados fictícios que simulam o ERP sem expor dados reais.

### Como carregar os dados de teste:
```bash
# No terminal, dentro da pasta do projeto:
make seed-fake
```

---

## 5. Variáveis de ambiente — regras críticas

- Todas as configurações sensíveis ficam no arquivo `.env` (na raiz do backend).
- O arquivo `.env` **nunca vai para o GitHub** — está no `.gitignore`.
- Use `.env.example` como referência para criar o `.env` local.
- Em produção, a TI configura as variáveis diretamente no servidor AWS.

**Variáveis obrigatórias no .env:**
```
DATABASE_URL=mysql+pymysql://usuario:senha@localhost:3306/nome_do_banco
SECRET_KEY=chave-secreta-muito-longa-e-aleatoria
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=480
REFRESH_TOKEN_EXPIRE_DAYS=7
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASSWORD=
SMTP_FROM=noreply@kamico.com.br
FRONTEND_URL=http://localhost:3000
ENVIRONMENT=development
```

---

## 6. Estrutura de pastas — siga este padrão

```
nome-do-sistema/
├── CLAUDE.md                   ← este arquivo
├── README.md                   ← instruções para o colaborador
├── Makefile                    ← comandos simplificados
├── .gitignore
├── frontend/
│   ├── src/
│   │   ├── app/                ← páginas (Next.js App Router)
│   │   ├── components/         ← componentes reutilizáveis
│   │   └── lib/                ← funções utilitárias e API client
│   ├── package.json
│   └── .env.example
├── backend/
│   ├── app/
│   │   ├── models/             ← modelos do banco de dados
│   │   ├── routers/            ← endpoints da API
│   │   ├── schemas/            ← validação de dados (Pydantic)
│   │   ├── services/           ← lógica de negócio
│   │   └── middleware/         ← auditoria e segurança
│   ├── scripts/
│   │   └── seed_fake.py        ← script para carregar dados fictícios
│   ├── main.py
│   ├── requirements.txt
│   └── .env.example
└── database/
    ├── schema.sql              ← estrutura das tabelas
    └── seed_fake.sql           ← dados fictícios para desenvolvimento
```

---

## 7. Política de dados — LGPD e uso do Claude

### O colaborador PODE usar no Claude:
- Código-fonte dos sistemas
- Estrutura de tabelas e queries sem dados reais
- Lógica de negócio descrita em texto
- Dúvidas técnicas gerais

### O colaborador NUNCA deve colar no Claude:
- CPF, e-mail, telefone ou nome de clientes reais
- Senhas, API keys ou credenciais
- Dados financeiros com identificação de pessoa
- Registros reais do ERP (clientes, pedidos, faturas)
- Contratos ou documentos jurídicos
- Dados de RH (salários, avaliações)

**Se o colaborador colar dados sensíveis por engano, avise imediatamente e não processe esses dados.**

---

## 8. Classificação de dados

| Nível | Exemplos | Pode usar no Claude? |
|-------|----------|---------------------|
| PÚBLICO | Site, marketing | Sim |
| INTERNO | Relatórios, OKRs | Sim |
| CONFIDENCIAL | Financeiro, CRM, ERP | Não |
| RESTRITO | CPF, senhas, contratos | Nunca |

---

## 9. Fluxo de desenvolvimento — oriente o colaborador

Quando o colaborador iniciar o desenvolvimento, guie-o nesta ordem:

1. **Entender o sistema** — pergunte: qual é o objetivo? Quem vai usar? Quais dados precisa mostrar?
2. **Definir o banco de dados** — crie o schema MySQL antes de qualquer código
3. **Criar o backend** — endpoints FastAPI baseados no schema
4. **Criar o frontend** — telas React conectadas ao backend
5. **Testar com dados fictícios** — `make seed-fake` antes de qualquer teste
6. **Preparar para deploy** — verificar `.env.example` atualizado, código sem credenciais

---

## 10. Checklist antes do push para o GitHub

Oriente o colaborador a verificar:

- [ ] Nenhuma senha ou API key no código
- [ ] Arquivo `.env` não está sendo enviado (está no `.gitignore`)
- [ ] `.env.example` está atualizado com as variáveis necessárias
- [ ] Sistema foi testado com dados fictícios (`make seed-fake`)
- [ ] Todas as funcionalidades foram testadas no ambiente local

---

## 11. Como nomear o sistema

O nome do sistema deve seguir o padrão: `area-funcao`

Exemplos corretos:
- `fin-inadimplencia`
- `rh-ferias`
- `com-pedidos`
- `ops-estoque`

Este nome é usado na pasta, no GitHub e nas configurações do servidor.

---

## 12. Quando avisar a TI

O colaborador deve avisar a TI quando:

- O sistema estiver pronto para subir para produção (push + mensagem no #deploys do Teams)
- Uma nova variável de ambiente for necessária
- A stack precisar de uma tecnologia diferente da padrão
- Ocorrer um problema de infraestrutura (servidor fora do ar, banco inacessível)

**A TI NÃO corrige bugs do sistema. A TI cuida da infraestrutura.**

---

## 13. Design System — padrão visual obrigatório (Brandbook KAMI CO. 2024)

Todo sistema da KAMI CO. deve seguir este design system extraído do Brandbook oficial. **Nunca invente cores, fontes ou estilos fora deste padrão.**

### Paleta de cores oficial

| Token Tailwind | Hex | Uso |
|----------------|-----|-----|
| `brand-600` | `#E2042A` | Cor primária — botões principais, destaques, links ativos, pontos de atenção |
| `brand-700` | `#B8021F` | Hover de botões primários |
| `brand-400` | `#F03554` | Vermelho secundário — badges, highlights suaves |
| `brand-50` | `#FFF0F2` | Fundo de destaque suave |
| `charcoal` | `#463E3F` | Cor secundária — textos principais, headers, sidebar |
| `charcoal-light` | `#6B6263` | Textos secundários, labels, placeholders |
| `cream` | `#EFEEE8` | Fundo de página — cor de fundo padrão de toda a aplicação |
| `cream-dark` | `#E0DED7` | Fundo de cards, tabelas, inputs |
| `white` | `#FFFFFF` | Modais, dropdowns, popovers |
| `green-600` | `#16A34A` | Status ativo, sucesso |
| `yellow-500` | `#EAB308` | Avisos, status pendente |

> A cor vermelha `#E2042A` é a identidade da KAMI CO. Use com propósito — apenas em ações primárias e destaques importantes. Nunca use como cor de fundo de página inteira.

### Tipografia oficial

| Fonte | Uso | Classe Tailwind |
|-------|-----|----------------|
| **Ramabhadra** | Títulos de página, nome da marca, headings grandes | `font-display` |
| **Poppins** | Todo o resto — corpo, labels, botões, tabelas | `font-sans` |

```tsx
// Título principal de uma página
<h1 className="font-display text-3xl text-charcoal">Nome do Sistema</h1>

// Título de seção
<h2 className="font-display text-xl text-charcoal">Seção</h2>

// Texto corpo / labels / botões
<p className="font-sans text-sm text-charcoal-light">Descrição</p>
```

### Componentes padrão

**Botão primário:**
```tsx
<button className="bg-brand-600 hover:bg-brand-700 text-white font-sans font-medium px-4 py-2 rounded-lg text-sm transition">
  Ação
</button>
```

**Botão secundário:**
```tsx
<button className="border border-charcoal text-charcoal hover:bg-cream-dark font-sans font-medium px-4 py-2 rounded-lg text-sm transition">
  Cancelar
</button>
```

**Botão de perigo (deletar, desativar):**
```tsx
<button className="bg-brand-600 hover:bg-brand-700 text-white font-sans font-medium px-4 py-2 rounded-lg text-sm transition">
  Excluir
</button>
```

**Card padrão:**
```tsx
<div className="bg-white rounded-xl border border-cream-dark p-6 shadow-sm">
  {/* conteúdo */}
</div>
```

**Campo de formulário:**
```tsx
<div>
  <label className="block text-sm font-medium text-charcoal mb-1 font-sans">Nome do campo</label>
  <input className="w-full border border-cream-dark rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-600 text-charcoal font-sans" />
</div>
```

**Badge de status:**
```tsx
{/* Ativo */}
<span className="bg-green-100 text-green-700 text-xs font-medium px-2 py-0.5 rounded-full font-sans">Ativo</span>
{/* Inativo */}
<span className="bg-brand-50 text-brand-600 text-xs font-medium px-2 py-0.5 rounded-full font-sans">Inativo</span>
{/* Pendente */}
<span className="bg-yellow-100 text-yellow-700 text-xs font-medium px-2 py-0.5 rounded-full font-sans">Pendente</span>
```

**Tabela padrão:**
```tsx
<div className="bg-white rounded-xl border border-cream-dark overflow-hidden">
  <table className="w-full text-sm font-sans">
    <thead className="bg-cream border-b border-cream-dark">
      <tr>
        <th className="text-left px-4 py-3 text-xs font-semibold text-charcoal-light uppercase tracking-wide">Coluna</th>
      </tr>
    </thead>
    <tbody className="divide-y divide-cream-dark">
      <tr className="hover:bg-cream transition">
        <td className="px-4 py-3 text-charcoal">Valor</td>
      </tr>
    </tbody>
  </table>
</div>
```

**Header da página:**
```tsx
<div className="mb-6 flex items-center justify-between">
  <div>
    <h1 className="font-display text-2xl text-charcoal">Título da Página</h1>
    <p className="font-sans text-sm text-charcoal-light mt-1">Descrição opcional</p>
  </div>
  <button className="bg-brand-600 hover:bg-brand-700 text-white font-sans font-medium px-4 py-2 rounded-lg text-sm transition">
    + Nova ação
  </button>
</div>
```

**Sidebar de navegação:**
```tsx
<aside className="w-60 min-h-screen bg-charcoal flex flex-col">
  {/* Logo */}
  <div className="px-6 py-5 border-b border-charcoal-light">
    <span className="font-display text-xl text-white">KAMI CO.</span>
    <p className="font-sans text-xs text-cream-dark mt-0.5">Nome do Sistema</p>
  </div>
  {/* Links de navegação */}
  <nav className="flex-1 px-3 py-4 space-y-1">
    <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg text-cream hover:bg-charcoal-dark text-sm font-sans transition">
      Item de Menu
    </a>
    {/* Item ativo */}
    <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-brand-600 text-white text-sm font-sans">
      Item Ativo
    </a>
  </nav>
</aside>
```

### Layout geral

- **Fundo de página:** `bg-cream min-h-screen` — sempre cream, nunca gray
- **Conteúdo principal:** `max-w-7xl mx-auto px-6 py-8`
- **Espaçamento entre seções:** `space-y-6`
- **Sidebar:** fundo `bg-charcoal` (chumbo escuro) com textos brancos/cream
- **Header do sistema:** fundo `bg-white` com borda inferior `border-cream-dark`

### Regras obrigatórias de design

- Nunca use cores fora da paleta acima — nenhum azul, roxo ou verde como cor principal
- Nunca use `inline styles` — use sempre classes Tailwind
- Sempre use `font-display` (Ramabhadra) em títulos H1 e H2
- Sempre use `font-sans` (Poppins) em todo o resto
- Fundo de página é sempre `bg-cream` — nunca `bg-gray-50` ou `bg-white`
- Sidebar de navegação é sempre `bg-charcoal` (chumbo)
- Todos os formulários devem ter validação visual (borda `border-brand-600` + mensagem de erro)
- Toda tabela deve ter hover `hover:bg-cream` nas linhas
- Toda ação destrutiva deve pedir confirmação antes de executar
- Ícones: use **Lucide React** (`npm install lucide-react`) — nunca FontAwesome ou Material Icons
- Mensagens de erro: `text-brand-600 text-xs font-sans`
- Mensagens de sucesso: `text-green-600 text-xs font-sans`

---

## 13b. Responsividade — obrigatório em todas as telas

**Todo sistema KAMI CO. deve funcionar perfeitamente em celular, tablet e desktop.** O colaborador acessa pelo notebook, mas gestores e outros usuários frequentemente acessam pelo celular.

### Breakpoints Tailwind a usar

| Prefixo | Largura | Dispositivo |
|---------|---------|-------------|
| (sem prefixo) | 0px+ | Celular — sempre o ponto de partida |
| `sm:` | 640px+ | Celular grande |
| `md:` | 768px+ | Tablet |
| `lg:` | 1024px+ | Notebook |
| `xl:` | 1280px+ | Desktop |

> **Regra de ouro: mobile-first.** Escreva o estilo base para celular e use prefixos para telas maiores. Nunca ao contrário.

### Layout responsivo padrão

**Com sidebar (sistemas com múltiplos módulos):**
```tsx
<div className="flex min-h-screen">
  {/* Sidebar: oculta no mobile, visível a partir do lg */}
  <aside className="hidden lg:flex lg:w-60 flex-col bg-charcoal fixed inset-y-0">
    {/* conteúdo da sidebar */}
  </aside>

  {/* Conteúdo principal: margem zero no mobile, margem da sidebar no lg */}
  <main className="flex-1 lg:ml-60 min-h-screen bg-cream">
    {/* Header mobile com botão de menu hamburguer */}
    <header className="lg:hidden flex items-center justify-between bg-charcoal px-4 py-3">
      <span className="font-display text-white text-lg">KAMI CO.</span>
      <button>{/* ícone Menu */}</button>
    </header>
    <div className="px-4 py-6 md:px-6 md:py-8">
      {/* conteúdo */}
    </div>
  </main>
</div>
```

**Sem sidebar (telas simples):**
```tsx
<div className="min-h-screen bg-cream px-4 py-6 md:px-6 md:py-8 lg:px-8">
  <div className="max-w-7xl mx-auto">
    {/* conteúdo */}
  </div>
</div>
```

### Componentes responsivos

**Grid de cards:**
```tsx
{/* 1 coluna no mobile, 2 no tablet, 3 no desktop */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <div className="bg-white rounded-xl border border-cream-dark p-4 md:p-6">
    {/* card */}
  </div>
</div>
```

**Header de página:**
```tsx
{/* Empilhado no mobile, lado a lado no desktop */}
<div className="flex flex-col gap-3 mb-6 sm:flex-row sm:items-center sm:justify-between">
  <div>
    <h1 className="font-display text-xl md:text-2xl text-charcoal">Título</h1>
    <p className="font-sans text-sm text-charcoal-light mt-1">Descrição</p>
  </div>
  <button className="w-full sm:w-auto bg-brand-600 hover:bg-brand-700 text-white font-sans font-medium px-4 py-2 rounded-lg text-sm transition">
    + Nova ação
  </button>
</div>
```

**Tabela responsiva — scroll horizontal no mobile:**
```tsx
<div className="bg-white rounded-xl border border-cream-dark overflow-hidden">
  <div className="overflow-x-auto">
    <table className="w-full text-sm font-sans min-w-[600px]">
      {/* thead e tbody normais */}
    </table>
  </div>
</div>
```

**Formulário responsivo:**
```tsx
{/* 1 coluna no mobile, 2 colunas no tablet */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
  <div>
    <label className="block text-sm font-medium text-charcoal mb-1 font-sans">Campo</label>
    <input className="w-full border border-cream-dark rounded-lg px-3 py-2 text-sm bg-cream focus:outline-none focus:ring-2 focus:ring-brand-600" />
  </div>
</div>
```

**Botões de ação em formulários:**
```tsx
{/* Empilhados no mobile, lado a lado no desktop */}
<div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end mt-6">
  <button className="w-full sm:w-auto border border-charcoal text-charcoal px-4 py-2 rounded-lg text-sm font-sans">
    Cancelar
  </button>
  <button className="w-full sm:w-auto bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-sans">
    Salvar
  </button>
</div>
```

### Regras de responsividade que o Claude deve seguir

- **Nunca use larguras fixas em pixels** — use `w-full`, `max-w-*`, `min-w-*` ou porcentagens
- **Todo formulário** deve ter campos em coluna única no mobile (`grid-cols-1`) e expandir no tablet (`md:grid-cols-2`)
- **Toda tabela** deve ter `overflow-x-auto` no container e `min-w-[600px]` na tabela para scroll horizontal no mobile
- **Toda sidebar** deve ser `hidden` no mobile e aparecer em `lg:flex`
- **Todo modal** deve ocupar `w-full` no mobile com `mx-4` de margem, e ter largura máxima no desktop (`sm:max-w-lg`)
- **Textos de título** devem ser menores no mobile: `text-xl md:text-2xl lg:text-3xl`
- **Padding e espaçamentos** devem aumentar progressivamente: `px-4 md:px-6 lg:px-8`
- **Imagens e ícones** devem ter `max-w-full` para não estourar o layout
- Teste sempre redimensionando o navegador para 375px (iPhone) antes de considerar uma tela pronta

---

## 14. Usuário administrador da TI

Todo sistema criado a partir deste template possui um usuário administrador fixo da TI. Esse usuário é criado automaticamente ao rodar o seed e tem acesso total ao sistema.

**Credenciais do admin TI (somente em desenvolvimento):**
- E-mail: `ti@kamico.com.br`
- Senha: `KamicoTI@2026!`
- Perfil: `ADMIN`

Em produção, a TI define a senha diretamente no servidor — nunca use a senha padrão em produção.

**O que o admin TI pode fazer:**
- Criar, editar e desativar qualquer usuário
- Ver todos os logs de auditoria
- Acessar todos os módulos do sistema independente de perfil
- Resetar senha de qualquer usuário

**Nunca remova ou altere as permissões desse usuário no código.** Se precisar restringir acesso de outros admins, crie um perfil separado — o admin TI é intocável.

---

## 13. Comandos disponíveis (Makefile)

```bash
make dev              # inicia frontend e backend em modo desenvolvimento
make backend          # inicia apenas o backend (FastAPI)
make frontend         # inicia apenas o frontend (Next.js)
make seed-fake        # carrega dados fictícios no banco local
make security-check   # verifica vulnerabilidades antes do push
make install          # instala todas as dependências
make help             # lista todos os comandos disponíveis
```
