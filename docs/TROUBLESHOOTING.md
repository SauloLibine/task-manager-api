# Troubleshooting - Soluções para Problemas Comuns

## Problemas de Instalação e Inicialização

### Problema: "npm: command not found"

**Causa**: Node.js ou npm não estão instalados ou não estão no PATH.

**Solução**:
1. Verifique se Node.js está instalado:
   ```bash
   node --version
   npm --version
   ```
2. Se não estiver instalado, baixe em https://nodejs.org/
3. Após instalar, reinicie o terminal

---

### Problema: "Cannot find module 'express'"

**Causa**: Dependências não foram instaladas.

**Solução**:
```bash
npm install
```

Verifique se o arquivo `package.json` está no diretório raiz do projeto.

---

### Problema: "EADDRINUSE: address already in use :::3000"

**Causa**: A porta 3000 já está em uso por outro processo.

**Solução**:

**Windows:**
```cmd
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**macOS/Linux:**
```bash
lsof -i :3000
kill -9 <PID>
```

**Ou mude a porta:**
```bash
PORT=3001 npm start
```

---

## Problemas de Banco de Dados

### Problema: "ENOENT: no such file or directory 'data/tasks.json'"

**Causa**: Arquivo de banco de dados não foi criado ou foi deletado.

**Solução**:
1. O arquivo será criado automaticamente na primeira requisição
2. Ou crie manualmente:
   ```bash
   mkdir data
   echo "[]" > data/tasks.json
   ```

---

### Problema: "SyntaxError: Unexpected token < in JSON at position 0"

**Causa**: O arquivo `tasks.json` está corrompido ou vazio.

**Solução**:
1. Abra o arquivo `data/tasks.json`
2. Verifique se contém apenas `[]` ou um JSON válido
3. Se corrompido, limpe com:
   ```bash
   echo "[]" > data/tasks.json
   ```

---

## Problemas de Requisições HTTP

### Problema: "POST request returns 400 - Os campos title e description são obrigatórios"

**Causa**: Faltam campos obrigatórios no body da requisição.

**Solução**:
Certifique-se de enviar um JSON válido:
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Meu título","description":"Minha descrição"}'
```

Verifique:
- ✅ `Content-Type: application/json` está no header
- ✅ JSON está válido
- ✅ Ambos os campos existem

---

### Problema: "404 - Rota não encontrada"

**Causa**: URL incorreta.

**Solução**:
Verifique se está usando:
- ✅ `GET /api/tasks` (listar)
- ✅ `POST /api/tasks` (criar)
- ✅ `GET /api/tasks/:id` (obter)
- ✅ `PUT /api/tasks/:id` (atualizar)
- ✅ `DELETE /api/tasks/:id` (deletar)
- ✅ `PATCH /api/tasks/:id/complete` (marcar completo)

---

### Problema: "400 - O ID fornecido não é um UUID válido"

**Causa**: ID não é um UUID válido v4.

**Solução**:
Use o ID retornado ao criar uma tarefa. Um UUID v4 válido tem este formato:
```
550e8400-e29b-41d4-a716-446655440000
```

---

### Problema: "404 - Tarefa não encontrada"

**Causa**: Tarefa com esse ID não existe.

**Solução**:
1. Verifique se o ID está correto
2. Liste todas as tarefas para obter um ID válido:
   ```bash
   curl http://localhost:3000/api/tasks
   ```
3. Use um ID da lista

---

## Problemas de CSV

### Problema: "Erro ao fazer parsing do CSV"

**Causa**: Arquivo CSV em formato inválido.

**Solução**:
Certifique-se de que seu CSV:
1. Tem headers `title` e `description`
2. Está em UTF-8
3. Usa quebras de linha corretas
4. Não tem BOM (Byte Order Mark)

Exemplo correto:
```csv
title,description
Tarefa 1,Descrição 1
Tarefa 2,Descrição 2
```

---

### Problema: "O CSV deve conter as colunas: title, description"

**Causa**: Arquivo CSV não tem as colunas necessárias.

**Solução**:
Adicione os headers:
```csv
title,description
Seu Título,Sua Descrição
```

---

### Problema: "Arquivo muito grande. Limite: 10MB"

**Causa**: Arquivo excede 10MB.

**Solução**:
Divida o arquivo em partes menores ou remova linhas desnecessárias.

---

## Problemas de Validação

### Problema: "O campo title não pode estar vazio"

**Causa**: Campo enviado em branco ou com apenas espaços.

**Solução**:
Envie um título com pelo menos 1 caractere não-branco:
```json
{"title": "Meu Título", "description": "Descrição"}
```

---

### Problema: "title deve ter até 255 caracteres"

**Causa**: Título é muito longo.

**Solução**:
Reduza o comprimento do título para máximo 255 caracteres.

---

### Problema: "description deve ter até 1000 caracteres"

**Causa**: Descrição é muito longa.

**Solução**:
Reduza a descrição para máximo 1000 caracteres.

---

## Problemas de Paginação

### Problema: "Paginação retorna resultados inesperados"

**Causa**: Parâmetros de página incorretos.

**Solução**:
```bash
# Sintaxe correta:
curl "http://localhost:3000/api/tasks?page=1&pageSize=10"

# Verificações:
# - page deve ser > 0
# - pageSize deve ser > 0
# - page não deve exceder número total de páginas (retorna array vazio)
```

---

## Problemas de Performance

### Problema: "API responde lentamente"

**Causa**: Arquivo de dados muito grande.

**Solução**:
1. Use paginação:
   ```bash
   curl "http://localhost:3000/api/tasks?pageSize=10"
   ```
2. Use filtros para reduzir resultados:
   ```bash
   curl "http://localhost:3000/api/tasks?title=importante"
   ```
3. Considere migrar para banco de dados real (MongoDB, PostgreSQL)

---

## Problemas de Logs

### Problema: "Não consigo ver os logs"

**Causa**: Pode estar usando background process ou output redirecionado.

**Solução**:
1. Assegure-se de usar o modo foreground:
   ```bash
   npm start
   # Não use: npm start > output.log 2>&1 &
   ```
2. Em desenvolvimento, use:
   ```bash
   npm run dev
   ```

---

## Problemas com Postman/Insomnia

### Problema: "Connection refused" ao conectar a API

**Causa**: Servidor não está rodando.

**Solução**:
1. Verifique se o servidor foi iniciado:
   ```bash
   npm start
   ```
2. Verifique se está rodando na porta correta (padrão: 3000)
3. Verifique se utiliza `http://` (não `https://`)

---

### Problema: "Headers não são aceitos"

**Causa**: Tipo de content-type incorreto.

**Solução**:
Use `Content-Type: application/json` para requisições JSON.

---

## Depuração

### Ativar logs detalhados

Edite o arquivo `src/server.js` e adicione:

```javascript
// No início do arquivo
if (process.env.DEBUG) {
  console.log('[DEBUG] Iniciando aplicação...');
}
```

Depois execute:
```bash
DEBUG=* npm start
```

---

### Verificar estrutura do projeto

```bash
# Linux/macOS
tree -I 'node_modules|data' src/

# Windows (PowerShell)
Get-ChildItem -Recurse -Exclude node_modules,data src/
```

---

### Limpar e reinstalar

Se tudo mais falhar:
```bash
rm -rf node_modules package-lock.json
npm install
npm start
```

---

## Contato e Suporte

Se o problema persistir:

1. Verifique todos os logs do console
2. Compare a estrutura com o README.md
3. Tente criar um exemplo mínimo que reproduza o problema
4. Verifique se há typos nas URLs ou variáveis

---

**Boa sorte! 🚀**
