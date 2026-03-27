const express = require('express');
const logger = require('./middlewares/logger');
const { errorHandler, notFoundHandler } = require('./middlewares/errorHandler');
const tasksRouter = require('./routes/tasks');
const { getDatabase } = require('./models/Database');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares globais
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);

// Rota de health check
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API está funcionando corretamente',
    timestamp: new Date().toISOString()
  });
});

// Rota de documentação básica
app.get('/api/docs', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API REST de Gerenciamento de Tarefas',
    version: '1.0.0',
    endpoints: {
      GET: {
        '/api/tasks': 'Listar todas as tarefas (com filtros e paginação)',
        '/api/tasks/:id': 'Obter uma tarefa específica'
      },
      POST: {
        '/api/tasks': 'Criar uma nova tarefa',
        '/api/tasks/import/csv': 'Importar tarefas via CSV',
        '/api/tasks/import/json': 'Importar tarefas via JSON'
      },
      PUT: {
        '/api/tasks/:id': 'Atualizar uma tarefa'
      },
      PATCH: {
        '/api/tasks/:id/complete': 'Marcar uma tarefa como concluída'
      },
      DELETE: {
        '/api/tasks/:id': 'Deletar uma tarefa'
      }
    }
  });
});

// Rotas da API
app.use('/api/tasks', tasksRouter);

// Middleware para rotas não encontradas
app.use(notFoundHandler);

// Middleware para tratamento de erros (deve ser o último)
app.use(errorHandler);

// Iniciar servidor
const startServer = async () => {
  try {
    // Carregar banco de dados ao iniciar
    await getDatabase();
    
    app.listen(PORT, () => {
      console.log(`\n${'='.repeat(50)}`);
      console.log(`API de Tarefas iniciada com sucesso!`);
      console.log(`Servidor rodando em: http://localhost:${PORT}`);
      console.log(`Health check: http://localhost:${PORT}/health`);
      console.log(`Documentação: http://localhost:${PORT}/api/docs`);
      console.log(`${'='.repeat(50)}\n`);
    });
  } catch (error) {
    console.error('[ERROR] Falha ao iniciar o servidor:', error.message);
    process.exit(1);
  }
};

startServer();

// Tratamento de erros não capturados
process.on('unhandledRejection', (reason, promise) => {
  console.error('[UNHANDLED REJECTION]', reason);
});

process.on('uncaughtException', (error) => {
  console.error('[UNCAUGHT EXCEPTION]', error);
  process.exit(1);
});

module.exports = app;
