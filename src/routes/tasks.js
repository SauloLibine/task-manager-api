const express = require('express');
const router = express.Router();

const TaskController = require('../controllers/TaskController');
const { validateTaskCreation, validateTaskUpdate, validateParamId } = require('../middlewares/validation');
const { uploadCSV } = require('../middlewares/upload');

// Rota para listar todas as tarefas com filtros e paginação
router.get('/', TaskController.getAllTasks);

// Rota para obter uma tarefa específica por ID
router.get('/:id', validateParamId, TaskController.getTaskById);

// Rota para criar uma nova tarefa
router.post('/', validateTaskCreation, TaskController.createTask);

// Rota para atualizar uma tarefa
router.put('/:id', validateParamId, validateTaskUpdate, TaskController.updateTask);

// Rota para marcar uma tarefa como concluída
router.patch('/:id/complete', validateParamId, TaskController.completeTask);

// Rota para deletar uma tarefa
router.delete('/:id', validateParamId, TaskController.deleteTask);

// Rota para importar tarefas via CSV
router.post('/import/csv', uploadCSV, TaskController.importTasks);

// Rota para importar tarefas via JSON
router.post('/import/json', TaskController.importTasksJSON);

module.exports = router;
