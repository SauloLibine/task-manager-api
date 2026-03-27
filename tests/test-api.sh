#!/bin/bash

# API REST de Tarefas - Exemplos de Requisições
# Certifique-se de que o servidor está rodando em http://localhost:3000

API_URL="http://localhost:3000"

echo "=========================================="
echo "API REST de Gerenciamento de Tarefas"
echo "Exemplos de Requisições"
echo "=========================================="
echo ""

# 1. Health Check
echo "1. Health Check"
echo "==============="
curl -X GET "$API_URL/health"
echo -e "\n\n"

# 2. Documentação da API
echo "2. Documentação da API"
echo "===================="
curl -X GET "$API_URL/api/docs"
echo -e "\n\n"

# 3. Listar todas as tarefas
echo "3. Listar todas as tarefas"
echo "=========================="
curl -X GET "$API_URL/api/tasks"
echo -e "\n\n"

# 4. Listar tarefas com paginação
echo "4. Listar tarefas com paginação (página 1, 5 itens por página)"
echo "============================================================"
curl -X GET "$API_URL/api/tasks?page=1&pageSize=5"
echo -e "\n\n"

# 5. Filtrar tarefas por título
echo "5. Filtrar tarefas por título"
echo "============================"
curl -X GET "$API_URL/api/tasks?title=API"
echo -e "\n\n"

# 6. Filtrar tarefas por descrição
echo "6. Filtrar tarefas por descrição"
echo "================================"
curl -X GET "$API_URL/api/tasks?description=Node"
echo -e "\n\n"

# 7. Filtrar tarefas concluídas
echo "7. Filtrar apenas tarefas concluídas"
echo "===================================="
curl -X GET "$API_URL/api/tasks?completed=true"
echo -e "\n\n"

# 8. Criar uma nova tarefa
echo "8. Criar uma nova tarefa"
echo "======================="
TASK_RESPONSE=$(curl -X POST "$API_URL/api/tasks" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Aprender Express.js",
    "description": "Estudar os conceitos fundamentais do Express.js e criar middlewares customizados"
  }')
echo "$TASK_RESPONSE"
echo -e "\n\n"

# Extrair ID da tarefa criada (aproximadamente)
TASK_ID=$(echo "$TASK_RESPONSE" | grep -o '"id":"[^"]*' | head -1 | cut -d'"' -f4)

if [ -z "$TASK_ID" ]; then
  echo "Aviso: Não foi possível extrair o ID da tarefa. Use um ID válido nos próximos exemplos."
  TASK_ID="TASK_ID_AQUI"
fi

echo "ID da tarefa criada: $TASK_ID"
echo ""

# 9. Obter uma tarefa específica
echo "9. Obter uma tarefa específica"
echo "============================"
curl -X GET "$API_URL/api/tasks/$TASK_ID"
echo -e "\n\n"

# 10. Atualizar uma tarefa
echo "10. Atualizar uma tarefa"
echo "======================="
curl -X PUT "$API_URL/api/tasks/$TASK_ID" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Dominar Express.js"
  }'
echo -e "\n\n"

# 11. Marcar tarefa como concluída
echo "11. Marcar tarefa como concluída"
echo "==============================="
curl -X PATCH "$API_URL/api/tasks/$TASK_ID/complete"
echo -e "\n\n"

# 12. Importar tarefas via JSON
echo "12. Importar tarefas via JSON"
echo "============================"
curl -X POST "$API_URL/api/tasks/import/json" \
  -H "Content-Type: application/json" \
  -d '{
    "tasks": [
      {
        "title": "Teste JSON 1",
        "description": "Primeira tarefa importada via JSON"
      },
      {
        "title": "Teste JSON 2",
        "description": "Segunda tarefa importada via JSON"
      }
    ]
  }'
echo -e "\n\n"

# 13. Importar tarefas via CSV
echo "13. Importar tarefas via CSV"
echo "============================"
echo "Certifique-se de que o arquivo 'example-tasks.csv' está no diretório do projeto"
if [ -f "example-tasks.csv" ]; then
  curl -X POST "$API_URL/api/tasks/import/csv" \
    -H "Content-Type: text/csv" \
    --data-binary @example-tasks.csv
else
  echo "Arquivo example-tasks.csv não encontrado. Crie o arquivo com as tarefas de exemplo."
fi
echo -e "\n\n"

# 14. Deletar uma tarefa
echo "14. Deletar uma tarefa"
echo "===================="
echo "Descomente a linha abaixo para deletar a tarefa criada no exemplo 8"
echo "curl -X DELETE \"$API_URL/api/tasks/$TASK_ID\""
echo ""
echo "=========================================="
echo "Exemplos concluídos!"
echo "=========================================="
