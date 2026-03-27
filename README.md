# API REST de Gerenciamento de Tarefas

Uma API REST completa para gerenciamento de tarefas (TODO list) desenvolvida em Node.js com Express.js, seguindo boas práticas de arquitetura backend.

## Características

✅ CRUD completo de tarefas
✅ Filtros avançados (title e description)
✅ Paginação integrada
✅ Importação via CSV
✅ Importação via JSON
✅ Validação robusta de dados
✅ Tratamento centralizado de erros
✅ Logs básicos
✅ Armazenamento em arquivo JSON
✅ Padrão MVC bem estruturado

## Requisitos

- Node.js 14.0 ou superior
- npm ou yarn

## Instalação

1. Clone ou extraia o repositório
2. Acesse o diretório do projeto:
```bash
cd crud_tarefas
```

3. Instale as dependências:
```bash
npm install
```

## Estrutura do Projeto

```
crud_tarefas/
├── src/
│   ├── controllers/       # Controladores (handlers das rotas)
│   │   └── TaskController.js
│   ├── services/          # Camada de lógica de negócios
│   │   └── TaskService.js
│   ├── models/            # Modelos de dados
│   │   ├── Task.js
│   │   └── Database.js
│   ├── routes/            # Definição de rotas
│   │   └── tasks.js
│   ├── middlewares/       # Middlewares customizados
│   │   ├── logger.js
│   │   ├── validation.js
│   │   ├── errorHandler.js
│   │   └── upload.js
│   ├── utils/             # Funções utilitárias
│   │   └── csvParser.js
│   └── server.js          # Arquivo principal
├── data/
│   └── tasks.json         # Banco de dados (storage)
├── package.json
└── README.md
```

## Como Usar

### 1. Iniciar o servidor

**Modo de produção:**
```bash
npm start
```

**Modo de desenvolvimento (com hot reload):**
```bash
npm run dev
```

O servidor será iniciado em `http://localhost:3000`

### 2. Testar a API

Você pode usar ferramentas como:
- [Postman](https://www.postman.com/)
- [Insomnia](https://insomnia.rest/)
- [curl](https://curl.se/)
- [REST Client](https://marketplace.visualstudio.com/items?itemName=humao.rest-client) (extensão VS Code)

## Endpoints da API

### Documentação
```http
GET /api/docs
```
Retorna a documentação completa dos endpoints.

### Health Check
```http
GET /health
```
Verifica se o servidor está funcionando.

---

## Tarefas

### 1. Listar todas as tarefas

```http
GET /api/tasks
```

**Query Parameters (opcionais):**
- `title` - Busca parcial no título
- `description` - Busca parcial na descrição
- `completed` - Filtro por status (true/false)
- `page` - Página da paginação (padrão: 1)
- `pageSize` - Itens por página (padrão: 10)

**Exemplo:**
```bash
curl "http://localhost:3000/api/tasks?title=projeto&page=1&pageSize=5"
```

**Resposta (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "title": "Implementar API",
      "description": "Criar endpoints REST",
      "completed": false,
      "created_at": "2024-03-27T15:30:00.000Z",
      "updated_at": "2024-03-27T15:30:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "pageSize": 5,
    "total": 12,
    "pages": 3
  }
}
```

---

### 2. Obter uma tarefa específica

```http
GET /api/tasks/:id
```

**Parâmetros:**
- `id` - UUID da tarefa

**Exemplo:**
```bash
curl "http://localhost:3000/api/tasks/550e8400-e29b-41d4-a716-446655440000"
```

**Resposta (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Implementar API",
    "description": "Criar endpoints REST",
    "completed": false,
    "created_at": "2024-03-27T15:30:00.000Z",
    "updated_at": "2024-03-27T15:30:00.000Z"
  }
}
```

---

### 3. Criar uma nova tarefa

```http
POST /api/tasks
Content-Type: application/json
```

**Body (obrigatório):**
```json
{
  "title": "Implementar API",
  "description": "Criar endpoints REST para gerenciar tarefas"
}
```

**Exemplo com curl:**
```bash
curl -X POST "http://localhost:3000/api/tasks" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Implementar API",
    "description": "Criar endpoints REST"
  }'
```

**Resposta (201 Created):**
```json
{
  "success": true,
  "message": "Tarefa criada com sucesso",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Implementar API",
    "description": "Criar endpoints REST",
    "completed": false,
    "created_at": "2024-03-27T15:30:00.000Z",
    "updated_at": "2024-03-27T15:30:00.000Z"
  }
}
```

---

### 4. Atualizar uma tarefa

```http
PUT /api/tasks/:id
Content-Type: application/json
```

**Body (pelo menos um campo):**
```json
{
  "title": "Novo título",
  "description": "Nova descrição"
}
```

**Exemplo:**
```bash
curl -X PUT "http://localhost:3000/api/tasks/550e8400-e29b-41d4-a716-446655440000" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "API implementada com sucesso"
  }'
```

**Resposta (200 OK):**
```json
{
  "success": true,
  "message": "Tarefa atualizada com sucesso",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "API implementada com sucesso",
    "description": "Criar endpoints REST",
    "completed": false,
    "created_at": "2024-03-27T15:30:00.000Z",
    "updated_at": "2024-03-27T15:35:00.000Z"
  }
}
```

---

### 5. Marcar tarefa como concluída

```http
PATCH /api/tasks/:id/complete
```

**Exemplo:**
```bash
curl -X PATCH "http://localhost:3000/api/tasks/550e8400-e29b-41d4-a716-446655440000/complete"
```

**Resposta (200 OK):**
```json
{
  "success": true,
  "message": "Tarefa marcada como concluída",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "API implementada com sucesso",
    "description": "Criar endpoints REST",
    "completed": true,
    "created_at": "2024-03-27T15:30:00.000Z",
    "updated_at": "2024-03-27T15:40:00.000Z"
  }
}
```

---

### 6. Deletar uma tarefa

```http
DELETE /api/tasks/:id
```

**Exemplo:**
```bash
curl -X DELETE "http://localhost:3000/api/tasks/550e8400-e29b-41d4-a716-446655440000"
```

**Resposta (200 OK):**
```json
{
  "success": true,
  "message": "Tarefa deletada com sucesso"
}
```

---

## Importação de Tarefas

### 1. Importar via CSV

```http
POST /api/tasks/import/csv
Content-Type: text/csv
```

**Formato do CSV:**
```
title,description
Estudar Node.js,Aprender fundamentos de Node.js
Implementar API,Criar endpoints REST
Testar aplicação,Validar todos os endpoints
```

**Exemplo com curl:**
```bash
curl -X POST "http://localhost:3000/api/tasks/import/csv" \
  -H "Content-Type: text/csv" \
  --data-binary @tasks.csv
```

**Resposta (201 Created):**
```json
{
  "success": true,
  "message": "3 tarefas importadas com sucesso",
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "title": "Estudar Node.js",
      "description": "Aprender fundamentos de Node.js",
      "completed": false,
      "created_at": "2024-03-27T15:50:00.000Z",
      "updated_at": "2024-03-27T15:50:00.000Z"
    },
    ...
  ]
}
```

---

### 2. Importar via JSON

```http
POST /api/tasks/import/json
Content-Type: application/json
```

**Body:**
```json
{
  "tasks": [
    {
      "title": "Estudar Node.js",
      "description": "Aprender fundamentos de Node.js"
    },
    {
      "title": "Implementar API",
      "description": "Criar endpoints REST"
    }
  ]
}
```

**Exemplo com curl:**
```bash
curl -X POST "http://localhost:3000/api/tasks/import/json" \
  -H "Content-Type: application/json" \
  -d '{
    "tasks": [
      {
        "title": "Estudar Node.js",
        "description": "Aprender fundamentos de Node.js"
      }
    ]
  }'
```

---

## Tratamento de Erros

A API retorna erros estruturados com mensagens descritivas.

### Exemplo de erro (400 Bad Request):
```json
{
  "success": false,
  "error": "Os campos title e description são obrigatórios"
}
```

### Exemplo de erro (404 Not Found):
```json
{
  "success": false,
  "error": "Tarefa não encontrada"
}
```

### Exemplo de erro (500 Internal Server Error):
```json
{
  "success": false,
  "error": "Erro interno do servidor"
}
```

## Validações

### Criação e Atualização de Tarefas:
- `title`: Obrigatório, string, não vazio, máximo 255 caracteres
- `description`: Obrigatório, string, não vazio, máximo 1000 caracteres

### Importação:
- CSV e JSON devem conter todos os campos obrigatórios
- Cada linha/item é validado individualmente

## Storage

Os dados são armazenados em arquivo JSON localizado em `data/tasks.json`. A aplicação utiliza o padrão Singleton para manter uma única instância do banco de dados em memória.

## Logs

A aplicação registra:
- Início e fim de cada requisição
- Erros de processamento
- Status de inicialização da aplicação

Os logs são exibidos no console.

## Melhorias Futuras

- Autenticação e autorização (JWT)
- Validação com Joi ou Yup
- Cache com Redis
- Integração com banco de dados real (MongoDB, PostgreSQL)
- Testes unitários e integração
- Docker
- CI/CD Pipeline
- Rate limiting
- Documentação com Swagger/OpenAPI

## Licença

MIT

## Autor

Desenvolvido como exemplo de arquitetura backend com Node.js e Express.js.

---

**Dúvidas ou sugestões?** Abra uma issue ou envie um pull request!
