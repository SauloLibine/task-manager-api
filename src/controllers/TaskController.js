const TaskService = require('../services/TaskService');
const { parseCSV } = require('../utils/csvParser');

class TaskController {
  async getAllTasks(req, res, next) {
    try {
      const { title, description, completed, page = 1, pageSize = 10 } = req.query;

      const filters = {};
      if (title) filters.title = title;
      if (description) filters.description = description;
      if (completed !== undefined) filters.completed = completed === 'true';

      const result = await TaskService.getAllTasks(filters, parseInt(page), parseInt(pageSize));

      res.status(200).json({
        success: true,
        data: result.data,
        pagination: result.pagination
      });
    } catch (error) {
      next(error);
    }
  }

  async getTaskById(req, res, next) {
    try {
      const { id } = req.params;
      const task = await TaskService.getTaskById(id);

      res.status(200).json({
        success: true,
        data: task
      });
    } catch (error) {
      next(error);
    }
  }

  async createTask(req, res, next) {
    try {
      const { title, description } = req.body;
      const task = await TaskService.createTask(title, description);

      res.status(201).json({
        success: true,
        message: 'Tarefa criada com sucesso',
        data: task
      });
    } catch (error) {
      next(error);
    }
  }

  async updateTask(req, res, next) {
    try {
      const { id } = req.params;
      const { title, description } = req.body;

      const task = await TaskService.updateTask(id, title, description);

      res.status(200).json({
        success: true,
        message: 'Tarefa atualizada com sucesso',
        data: task
      });
    } catch (error) {
      next(error);
    }
  }

  async completeTask(req, res, next) {
    try {
      const { id } = req.params;
      const task = await TaskService.completeTask(id);

      res.status(200).json({
        success: true,
        message: 'Tarefa marcada como concluída',
        data: task
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteTask(req, res, next) {
    try {
      const { id } = req.params;
      await TaskService.deleteTask(id);

      res.status(200).json({
        success: true,
        message: 'Tarefa deletada com sucesso'
      });
    } catch (error) {
      next(error);
    }
  }

  async importTasks(req, res, next) {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          error: 'Nenhum arquivo foi enviado'
        });
      }

      // Converter buffer para string
      const fileContent = req.file.buffer.toString('utf-8');

      // Fazer parsing do CSV
      const tasks = await parseCSV(fileContent);

      if (tasks.length === 0) {
        return res.status(400).json({
          success: false,
          error: 'O arquivo CSV está vazio ou não contém dados válidos'
        });
      }

      // Importar as tarefas
      const createdTasks = await TaskService.importTasksFromArray(tasks);

      res.status(201).json({
        success: true,
        message: `${createdTasks.length} tarefas importadas com sucesso`,
        data: createdTasks
      });
    } catch (error) {
      next(error);
    }
  }

  async importTasksJSON(req, res, next) {
    try {
      const { tasks } = req.body;

      if (!tasks) {
        return res.status(400).json({
          success: false,
          error: 'O campo tasks é obrigatório e deve ser um array'
        });
      }

      const createdTasks = await TaskService.importTasksFromArray(tasks);

      res.status(201).json({
        success: true,
        message: `${createdTasks.length} tarefas importadas com sucesso`,
        data: createdTasks
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new TaskController();
