# Documentação da Arquitetura

## Overview

Esta é uma API REST desenvolvida em **Node.js + Express.js** seguindo o padrão **MVC (Model-View-Controller)** com separação clara de responsabilidades.

## Padrões de Arquitetura

### 1. MVC - Model-View-Controller

- **Models**: Definem a estrutura de dados (`Task.js`) e a lógica de persistência (`Database.js`)
- **Controllers**: Handlers das rotas responsáveis por:
  - Receber requisições
  - Chamar serviços
  - Retornar respostas
- **Views**: Representadas pelo JSON retornado nas respostas

### 2. Service Layer

O `TaskService` implementa a lógica de negócios, desacoplando:
- Controllers (HTTP)
- Persistência de dados (Database)

### 3. Middleware Pipeline

A requisição passa por uma série de middlewares antes de chegar ao controller:

```
Request
  ↓
express.json() - Parsear JSON
  ↓
logger - Registrar requisição
  ↓
validation (se aplicável) - Validar dados
  ↓
upload (se aplicável) - Processar upload
  ↓
Controller
  ↓
Response
```

### 4. Singleton Pattern

A classe `Database` utiliza o padrão Singleton para garantir uma única instância em toda a aplicação:

```javascript
let databaseInstance = null;

async function getDatabase() {
  if (!databaseInstance) {
    databaseInstance = new Database();
    await databaseInstance.loadTasks();
  }
  return databaseInstance;
}
```

## Fluxo de uma Requisição

### Exemplo: Criar uma tarefa

```
1. POST /api/tasks
   |
2. express.json() -> Parseia o body
   |
3. logger -> Registra [timestamp] POST /api/tasks
   |
4. validateTaskCreation -> Valida title e description
   |
5. TaskController.createTask()
   |
   ├─> TaskService.createTask(title, description)
   │   |
   │   ├─> getDatabase()
   │   |
   │   └─> Database.createTask(title, description)
   │       |
   │       ├─> new Task(title, description) -> Gera UUID
   │       |
   │       ├─> this.tasks.push(taskJSON)
   │       |
   │       └─> saveTasks() -> Escreve em data/tasks.json
   |
6. TaskController retorna resposta 201 Created
   |
7. errorHandler (vazio neste caso)
   |
8. Response ao cliente
```

## Validação de Dados

### Middleware de Validação

Localizado em `src/middlewares/validation.js`:

- `validateTaskCreation`: Valida criação de tarefas
- `validateTaskUpdate`: Valida atualização de tarefas
- `validateParamId`: Valida UUID no parâmetro

**Validações executadas:**
- Campo obrigatório
- Tipo de dados correto (string)
- Não vazio (após trim)
- Comprimento máximo:
  - title: 255 caracteres
  - description: 1000 caracteres

### Tratamento de Erros

```
Validação falha?
  |
  └─> Erro 400 Bad Request
      {
        "success": false,
        "error": "Mensagem descritiva"
      }
```

## Storage - Arquivo JSON

### Estrutura do arquivo `data/tasks.json`

```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Aprender Node.js",
    "description": "Estudar fundamentos",
    "completed": false,
    "created_at": "2024-03-27T15:30:00.000Z",
    "updated_at": "2024-03-27T15:30:00.000Z"
  }
]
```

### Operações de Banco de Dados

| Operação | Método | Ação |
|----------|--------|------|
| READ | `loadTasks()` | Carrega do arquivo JSON |
| CREATE | `createTask()` | Adiciona e salva |
| UPDATE | `updateTask()` | Modifica e salva |
| DELETE | `deleteTask()` | Remove e salva |
| SAVE | `saveTasks()` | Persiste em JSON |

## Importação de Dados

### CSV Parser

Localizado em `src/utils/csvParser.js`:

**Síncrono (parseCSV):**
```javascript
- Usa csv-parse/sync
- Ideal para strings pequenas
- Retorna Promise com array de registros
```

**Assíncrono (parseCSVStream):**
```javascript
- Usa csv-parse com streams
- Ideal para arquivos grandes
- Processa linha por linha
```

### Dataset

A importação valida que o CSV contém colunas:
- `title` (obrigatório)
- `description` (obrigatório)

## Paginação

### Query String

```
GET /api/tasks?page=2&pageSize=10
```

### Resposta Paginada

```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "page": 2,
    "pageSize": 10,
    "total": 45,
    "pages": 5
  }
}
```

## Logging

### Sistema de Logs Básico

```
[timestamp] METHOD /path
[timestamp] METHOD /path - httpStatusCode
[ERROR] Mensagem de erro
[DB] Mensagem de banco de dados
[UNHANDLED REJECTION] Erro não capturado
[UNCAUGHT EXCEPTION] Exceção não capturada
```

## Tratamento de Erros

### Hierarquia de Erros

```
1. Validação (400)
   └─> Dados inválidos

2. Recurso não encontrado (404)
   └─> ID não existe

3. Erro do servidor (500)
   └─> Erro interno (arquivo, parsing, etc)
```

### Erro Customizado

```javascript
const error = new Error('Tarefa não encontrada');
error.status = 404;
throw error;
```

## Métodos HTTP Utilizados

| Método | Uso | Status de Sucesso |
|--------|-----|-------------------|
| GET | Leitura de dados | 200 OK |
| POST | Criação de recurso | 201 Created |
| PUT | Atualização completa | 200 OK |
| PATCH | Atualização parcial | 200 OK |
| DELETE | Remoção de recurso | 200 OK |

## Resposta Padrão da API

### Sucesso

```json
{
  "success": true,
  "message": "Descrição da ação (opcional)",
  "data": { /* dados da resposta */ },
  "pagination": { /* pagina ção (opcional) */ }
}
```

### Erro

```json
{
  "success": false,
  "error": "Descrição do erro"
}
```

## Status Codes Utilizados

| Status | Significado |
|--------|-------------|
| 200 | OK - Requisição bem-sucedida |
| 201 | Created - Recurso criado |
| 400 | Bad Request - Dados inválidos |
| 404 | Not Found - Recurso não encontrado |
| 500 | Internal Server Error - Erro no servidor |

## Dependências

### Produção

```json
{
  "express": "^4.18.2",     // Framework web
  "uuid": "^9.0.0",          // Geração de UUIDs
  "csv-parse": "^5.4.1",     // Parser de CSV
  "dotenv": "^16.0.3"        // Variáveis de ambiente
}
```

## Escalabilidade Futura

### Possíveis Melhorias

1. **Banco de Dados Real**
   - MongoDB: Sem schema, flexível
   - PostgreSQL: ACID, relacional

2. **Autenticação e Autorização**
   - JWT para autenticação stateless
   - Controle de acesso (RBAC)

3. **Performance**
   - Cache com Redis
   - índices de banco de dados
   - Rate limiting

4. **Qualidade de Código**
   - Testes unitários (Jest)
   - Testes de integração
   - Linting (ESLint)
   - Formatação (Prettier)

5. **Documentação API**
   - Swagger/OpenAPI
   - API Blueprint

6. **Deployment**
   - Docker containerização
   - CI/CD (GitHub Actions, Jenkins)
   - Monitoramento (DataDog, New Relic)

## Ambiente de Desenvolvimento

### Variáveis de Ambiente (.env)

```env
PORT=3000
NODE_ENV=development
DATABASE_PATH=./data/tasks.json
DEFAULT_PAGE_SIZE=10
```

### Modo Watch

Para desenvolvimento com reload automático:

```bash
npm run dev
```

Utiliza o flag `--watch` do Node.js para reiniciar o servidor ao detectar mudanças.

---

**Desenvolvido com ❤️ usando Node.js e Express.js**
