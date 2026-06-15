# 👥 API de Cadastro de Usuários

API REST para gerenciamento de usuários (CRUD completo), desenvolvida com Node.js, Express e Prisma ORM conectado ao MongoDB.

---

## 🛠️ Tecnologias Utilizadas

<div align="center">

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)

</div>

- **Node.js** — ambiente de execução
- **Express 5** — framework para criação da API
- **Prisma ORM** — comunicação com o banco de dados
- **MongoDB Atlas** — banco de dados na nuvem
- **CORS** — liberação de requisições entre origens
- **dotenv** — gerenciamento de variáveis de ambiente

---

## 📂 Estrutura do Projeto

```
├── prisma/
│   └── schema.prisma     # Modelo de dados
├── server.js              # Arquivo principal com as rotas da API
├── .env                   # Variáveis de ambiente (não versionado)
├── .gitignore
└── package.json
```

---

## ⚙️ Como Rodar o Projeto

### 1. Clone o repositório
```bash
git clone https://github.com/GiulianoMarrocco/SEU-REPOSITORIO.git
cd SEU-REPOSITORIO
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure as variáveis de ambiente
Crie um arquivo `.env` na raiz do projeto:
```
DATABASE_URL="sua-string-de-conexao-do-mongodb"
```

### 4. Gere o Prisma Client
```bash
npx prisma generate
```

### 5. Inicie o servidor
```bash
npm run dev
```

O servidor estará rodando em `http://localhost:3000`

---

## 📡 Endpoints da API

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/usuarios` | Lista todos os usuários |
| `POST` | `/usuarios` | Cadastra um novo usuário |
| `PUT` | `/usuarios/:id` | Atualiza um usuário existente |
| `DELETE` | `/usuarios/:id` | Remove um usuário |

### Exemplo de corpo (POST/PUT)
```json
{
  "name": "João Silva",
  "email": "joao@email.com",
  "age": 25
}
```

---

## 📝 Licença

Este projeto está sob a licença MIT.
