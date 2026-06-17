# Template Base — KAMI CO.

Modelo oficial de projeto para sistemas internos desenvolvidos com Claude Code.

---

## Antes de começar

1. **Defina o nome do sistema** no formato `area-funcao`. Ex: `fin-inadimplencia`, `rh-ferias`, `com-pedidos`
2. **Renomeie esta pasta** com o nome do seu sistema
3. **Avise a TI** pelo Teams com: seu nome de usuário no GitHub + nome do sistema

---

## Configuração inicial (fazer uma vez)

### 1. Instale as dependências

Abra o terminal (CMD ou PowerShell) dentro da pasta do projeto e execute:

```
make install
```

### 2. Configure o banco de dados

- Crie um banco MySQL local com o nome do seu sistema
- Execute o schema:

```sql
-- No MySQL Workbench ou terminal MySQL:
source database/schema.sql
```

### 3. Configure as variáveis de ambiente do backend

```
cd backend
copy .env.example .env
```

Abra o arquivo `.env` e preencha:
- `DATABASE_URL` com o nome do seu banco local
- `SECRET_KEY` com uma sequência aleatória longa (qualquer texto longo serve para desenvolvimento)

### 4. Configure as variáveis de ambiente do frontend

```
cd frontend
copy .env.example .env.local
```

---

## Desenvolvendo

### Iniciar o sistema completo

```
make dev
```

Isso abre dois terminais:
- Backend em **http://localhost:8000** (documentação: http://localhost:8000/docs)
- Frontend em **http://localhost:3000**

### Carregar dados fictícios para testes

```
make seed-fake
```

Isso cria 5 usuários de teste. Senha de todos: `Kamico@2026`

| E-mail | Perfil |
|--------|--------|
| admin@kamico.com.br | ADMIN |
| maria@kamico.com.br | USER |
| joao@kamico.com.br | USER |
| ana@kamico.com.br | READ_ONLY |
| carlos@kamico.com.br | USER |

---

## Antes de enviar o código para o GitHub

### 1. Execute a verificação de segurança

```
make security-check
```

Corrija todos os PROBLEMAS antes de continuar. AVISOS podem ser revisados com a TI.

### 2. Envie o código

```
git add .
git commit -m "v1.0 descricao-do-que-foi-feito"
git push origin main
```

### 3. Avise a TI

Envie mensagem no canal **#deploys** do Teams com:
- Nome do sistema
- O que foi desenvolvido/alterado
- Se precisa de novo deploy ou é só atualização de código

---

## Stack do projeto

| Camada | Tecnologia |
|--------|-----------|
| Frontend | React + Next.js 14 + Tailwind CSS |
| Backend | Python + FastAPI |
| Banco | MySQL 8.0 |
| Auth | JWT + bcrypt |
| Produção | AWS EC2 + RDS (gerenciado pela TI) |

---

## Dúvidas?

- Dúvidas técnicas: converse com o Claude Code (ele já conhece as regras da KAMI CO.)
- Problemas de infraestrutura: canal **#suporte-ti** no Teams
- Deploy: canal **#deploys** no Teams
