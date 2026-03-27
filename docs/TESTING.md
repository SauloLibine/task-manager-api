# Guia de Testes Rápidos

Este guia fornece instruções simples para testar a API uma vez que o servidor está rodando.

## Iniciando o Servidor

```bash
npm install
npm start
# ou npm run dev (com reload automático)
```

Você deverá ver:

```
==================================================
API de Tarefas iniciada com sucesso!
Servidor rodando em: http://localhost:3000
Health check: http://localhost:3000/health
Documentação: http://localhost:3000/api/docs
==================================================
```

## Teste 1: Health Check

**Objetivo**: Verificar se o servidor está respondendo

```bash
curl http://localhost:3000/health
```

**Resposta esperada**:
```json
{
  "success": true,
  "message": "API está funcionando corretamente",
  "timestamp": "2024-03-27T15:30:00.000Z"
}
```

---

## Teste 2: Criar uma Tarefa

**Objetivo**: Criar sua primeira tarefa

```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Minha Primeira Tarefa","description":"Esta é uma tarefa de teste"}'
```

**Resposta esperada** (201 Created):
```json
{
  "success": true,
  "message": "Tarefa criada com sucesso",
  "data": {
    "id": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
    "title": "Minha Primeira Tarefa",
    "description": "Esta é uma tarefa de teste",
    "completed": false,
    "created_at": "2024-03-27T15:30:00.000Z",
    "updated_at": "2024-03-27T15:30:00.000Z"
  }
}
```

**Copie o ID da tarefa para usar nos próximos testes!**

---

## Teste 3: Listar Tarefas

**Objetivo**: Visualizar todas as tarefas

```bash
curl http://localhost:3000/api/tasks
```

**Resposta esperada**:
```json
{
  "success": true,
  "data": [
    {
      "id": "...",
      "title": "Minha Primeira Tarefa",
      "description": "Esta é uma tarefa de teste",
      "completed": false,
      "created_at": "2024-03-27T15:30:00.000Z",
      "updated_at": "2024-03-27T15:30:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "pageSize": 10,
    "total": 1,
    "pages": 1
  }
}
```

---

## Teste 4: Filtrar Tarefas

**Objetivo**: Filtrar tarefas por título ou descrição

```bash
# Filtrar por título
curl "http://localhost:3000/api/tasks?title=Primeira"

# Filtrar por descrição
curl "http://localhost:3000/api/tasks?description=teste"
```

---

## Teste 5: Obter uma Tarefa Específica

**Objetivo**: Obter detalhes de uma tarefa pelo ID

```bash
# Substitua ID_AQUI pelo ID copiado no Teste 2
curl http://localhost:3000/api/tasks/ID_AQUI
```

---

## Teste 6: Atualizar uma Tarefa

**Objetivo**: Modificar o título e descrição

```bash
curl -X PUT http://localhost:3000/api/tasks/ID_AQUI \
  -H "Content-Type: application/json" \
  -d '{"title":"Tarefa Atualizada","description":"Descrição modificada"}'
```

---

## Teste 7: Marcar como Concluída

**Objetivo**: Marcar a tarefa como concluída

```bash
curl -X PATCH http://localhost:3000/api/tasks/ID_AQUI/complete
```

**Resposta esperada**:
```json
{
  "success": true,
  "message": "Tarefa marcada como concluída",
  "data": {
    "id": "...",
    "title": "Tarefa Atualizada",
    "description": "Descrição modificada",
    "completed": true,
    "created_at": "2024-03-27T15:30:00.000Z",
    "updated_at": "2024-03-27T15:35:00.000Z"
  }
}
```

---

## Teste 8: Importar via JSON

**Objetivo**: Importar múltiplas tarefas via JSON

```bash
curl -X POST http://localhost:3000/api/tasks/import/json \
  -H "Content-Type: application/json" \
  -d '{
    "tasks": [
      {
        "title": "Aprender JavaScript",
        "description": "Dominar JavaScript es6+"
      },
      {
        "title": "Estudar Express.js",
        "description": "Aprender routing e middlewares"
      }
    ]
  }'
```

---

## Teste 9: Importar via CSV

**Objetivo**: Importar tarefas de um arquivo CSV

### Opção 1: Usando arquivo de exemplo

```bash
curl -X POST http://localhost:3000/api/tasks/import/csv \
  -H "Content-Type: text/csv" \
  --data-binary @example-tasks.csv
```

### Opção 2: Criando um arquivo CSV

Crie o arquivo `tarefas.csv`:

```csv
title,description
Estudar React,Aprender React hooks e components
Configurar webpack,Configurar bundler do projeto
```

Depois importe:

```bash
curl -X POST http://localhost:3000/api/tasks/import/csv \
  -H "Content-Type: text/csv" \
  --data-binary @tarefas.csv
```

---

## Teste 10: Paginação

**Objetivo**: Testar a paginação de resultados

```bash
# Página 1, 3 itens por página
curl "http://localhost:3000/api/tasks?page=1&pageSize=3"

# Página 2, 3 itens por página
curl "http://localhost:3000/api/tasks?page=2&pageSize=3"
```

---

## Teste 11: Deletar uma Tarefa

**Objetivo**: Remover uma tarefa da lista

```bash
curl -X DELETE http://localhost:3000/api/tasks/ID_AQUI
```

**Resposta esperada**:
```json
{
  "success": true,
  "message": "Tarefa deletada com sucesso"
}
```

---

## Teste 12: Tratamento de Erros

**Objetivo**: Testar validações e tratamento de erros

### Erro: Campo obrigatório faltando

```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Sem descrição"}'
```

**Resposta esperada** (400):
```json
{
  "success": false,
  "error": "Os campos title e description são obrigatórios"
}
```

### Erro: Campo vazio

```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"","description":"Título vazio"}'
```

### Erro: Tarefa não encontrada

```bash
curl http://localhost:3000/api/tasks/id-invalido-12345
```

**Resposta esperada** (400):
```json
{
  "success": false,
  "error": "O ID fornecido não é um UUID válido"
}
```

---

## Fluxo Completo de Teste

Se quiser fazer um teste completo e ordenado:

```bash
# 1. Verificar saúde
curl http://localhost:3000/health

# 2. Criar tarefa 1
TASK1=$(curl -s -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Tarefa 1","description":"Descrição 1"}' | grep -o '"id":"[^"]*' | head -1 | cut -d'"' -f4)

echo "Task 1 ID: $TASK1"

# 3. Criar tarefa 2
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Tarefa 2","description":"Descrição 2"}'

# 4. Listar todas
curl http://localhost:3000/api/tasks

# 5. Atualizar tarefa 1
curl -X PUT http://localhost:3000/api/tasks/$TASK1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Tarefa 1 Atualizada"}'

# 6. Marcar como concluída
curl -X PATCH http://localhost:3000/api/tasks/$TASK1/complete

# 7. Listar novamente
curl http://localhost:3000/api/tasks

# 8. Deletar
curl -X DELETE http://localhost:3000/api/tasks/$TASK1
```

---

## Dicas

- **Postman**: Importe os exemplos em uma collection do Postman
- **Insomnia**: Use os exemplos diretamente no Insomnia
- **VS Code**: Instale a extensão "REST Client" e crie arquivo `.rest`
- **Arquivo JSON**: Verifique `data/tasks.json` para ver os dados persistidos

---

**Divirta-se testando! 🚀**
