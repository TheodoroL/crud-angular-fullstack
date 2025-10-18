# CRUD Angular Full Stack

Um projeto completo de CRUD (Create, Read, Update, Delete) desenvolvido com Angular no frontend e Node.js + Express no backend, utilizando Prisma como ORM e SQLite como banco de dados.

## 📋 Funcionalidades

- ✅ Criar tarefas
- ✅ Listar tarefas
- ✅ Atualizar tarefas
- ✅ Excluir tarefas
- ✅ Marcar tarefas como concluídas
- ✅ Interface responsiva com Angular
- ✅ API RESTful com Express
- ✅ Banco de dados SQLite com Prisma

## 🛠️ Tecnologias Utilizadas

### Frontend

- **Angular 19** - Framework para desenvolvimento web
- **TypeScript** - Linguagem de programação
- **RxJS** - Programação reativa
- **Angular Router** - Roteamento
- **Angular Forms** - Formulários reativos

### Backend

- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **TypeScript** - Linguagem de programação
- **Prisma** - ORM (Object-Relational Mapping)
- **SQLite** - Banco de dados
- **Zod** - Validação de esquemas
- **CORS** - Cross-Origin Resource Sharing

## 📁 Estrutura do Projeto

```
crud-angular-fullstack/
├── backend/                    # API do servidor
│   ├── prisma/                # Configurações do banco de dados
│   │   ├── schema.prisma      # Schema do Prisma
│   │   └── migrations/        # Migrações do banco
│   ├── src/
│   │   ├── http/              # Camada HTTP
│   │   │   ├── controller/    # Controladores
│   │   │   ├── middleware/    # Middlewares
│   │   │   └── router/        # Rotas
│   │   ├── lib/               # Bibliotecas e utilitários
│   │   │   ├── database/      # Configuração do banco
│   │   │   └── schema/        # Esquemas de validação
│   │   └── index.ts           # Ponto de entrada da API
│   └── package.json
└── frontend/                   # Aplicação Angular
    ├── src/
    │   ├── app/
    │   │   ├── components/     # Componentes reutilizáveis
    │   │   ├── models/         # Modelos TypeScript
    │   │   ├── pages/          # Páginas da aplicação
    │   │   └── services/       # Serviços para API
    │   └── index.html
    └── package.json
```

## 🚀 Como Executar o Projeto

### Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn
- Git

### 1. Clone o repositório

```bash
git clone <url-do-repositorio>
cd crud-angular-fullstack
```

### 2. Configuração do Backend

```bash
cd backend

# Instalar dependências
npm install

# Configurar variáveis de ambiente
# Crie um arquivo .env na raiz do backend com:
DATABASE_URL="file:./dev.db"
PORT=3000

# Executar migrações do banco
npx prisma migrate dev

# Iniciar o servidor em modo desenvolvimento
npm run dev
```

O backend estará rodando em `http://localhost:3000`

### 3. Configuração do Frontend

```bash
cd frontend

# Instalar dependências
npm install

# Iniciar a aplicação em modo desenvolvimento
npm start
```

O frontend estará disponível em `http://localhost:4200`

## 📚 API Endpoints

### Tarefas (Tasks)

| Método | Endpoint     | Descrição               |
| ------ | ------------ | ----------------------- |
| GET    | `/tasks`     | Listar todas as tarefas |
| GET    | `/tasks/:id` | Buscar tarefa por ID    |
| POST   | `/tasks`     | Criar nova tarefa       |
| PUT    | `/tasks/:id` | Atualizar tarefa        |
| DELETE | `/tasks/:id` | Excluir tarefa          |

### Exemplo de Payload

**Criar/Atualizar Tarefa:**

```json
{
  "title": "Título da tarefa",
  "description": "Descrição da tarefa",
  "isCompleted": false
}
```

## 🗄️ Modelo de Dados

### Task

```typescript
{
  id: string; // UUID gerado automaticamente
  title: string; // Título da tarefa
  description: string; // Descrição da tarefa
  isCompleted: boolean; // Status de conclusão (padrão: false)
}
```

## 🛠️ Scripts Disponíveis

### Backend

```bash
npm run dev      # Executar em modo desenvolvimento
npm run build    # Construir para produção
npm start        # Executar versão de produção
npm run lint     # Verificar código com ESLint
npm run format   # Formatar código automaticamente
```

### Frontend

```bash
npm start        # Executar em modo desenvolvimento
npm run build    # Construir para produção
npm test         # Executar testes
npm run watch    # Construir em modo watch
```

## 🎨 Funcionalidades da Interface

- **Lista de Tarefas**: Visualização de todas as tarefas cadastradas
- **Formulário Modal**: Criação e edição de tarefas em modal
- **Botões de Ação**: Editar, excluir e marcar como concluída
- **Design Responsivo**: Interface adaptável a diferentes dispositivos
- **Componentes Reutilizáveis**: Botões e modais modulares

## 🔧 Configurações Adicionais

### Banco de Dados

O projeto utiliza SQLite por padrão. Para usar outro banco de dados:

1. Atualize o `schema.prisma` com o provider desejado
2. Configure a `DATABASE_URL` no arquivo `.env`
3. Execute as migrações: `npx prisma migrate dev`

### CORS

O backend está configurado para aceitar requisições de qualquer origem. Para produção, configure origens específicas no arquivo `src/index.ts`.

## 📝 Licença

Este projeto está sob a licença ISC.

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📞 Suporte

Se você encontrar algum problema ou tiver dúvidas, sinta-se à vontade para abrir uma issue no repositório.

---

⭐ Se este projeto foi útil para você, considere dar uma estrela no repositório!
