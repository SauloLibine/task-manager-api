const { getDatabase } = require('../models/Database');

class TaskService {
  async getAllTasks(filters = {}, page = 1, pageSize = 10) {
    const db = await getDatabase();

    if (page || pageSize) {
      return db.getTasksByPage(filters, page, pageSize);
    }

    const tasks = await db.filterTasks(filters);
    return {
      data: tasks,
      pagination: null
    };
  }

  async getTaskById(id) {
    const db = await getDatabase();
    const task = await db.getTaskById(id);

    if (!task) {
      const error = new Error('Tarefa não encontrada');
      error.status = 404;
      throw error;
    }

    return task;
  }

  async createTask(title, description) {
    const db = await getDatabase();
    return db.createTask(title, description);
  }

  async updateTask(id, title, description) {
    const db = await getDatabase();
    const existing = await db.getTaskById(id);

    if (!existing) {
      const error = new Error('Tarefa não encontrada');
      error.status = 404;
      throw error;
    }

    return db.updateTask(id, title, description);
  }

  async completeTask(id) {
    const db = await getDatabase();
    const existing = await db.getTaskById(id);

    if (!existing) {
      const error = new Error('Tarefa não encontrada');
      error.status = 404;
      throw error;
    }

    return db.completeTask(id);
  }

  async deleteTask(id) {
    const db = await getDatabase();
    const existing = await db.getTaskById(id);

    if (!existing) {
      const error = new Error('Tarefa não encontrada');
      error.status = 404;
      throw error;
    }

    return db.deleteTask(id);
  }

  async importTasksFromArray(tasksArray) {
    const db = await getDatabase();
    
    // Validar que é um array
    if (!Array.isArray(tasksArray)) {
      const error = new Error('Os dados deve ser um array de tarefas');
      error.status = 400;
      throw error;
    }

    // Validar cada tarefa
    const validatedTasks = [];
    for (let i = 0; i < tasksArray.length; i++) {
      const task = tasksArray[i];

      if (!task.title || !task.description) {
        const error = new Error(`Linha ${i + 1}: Os campos title e description são obrigatórios`);
        error.status = 400;
        throw error;
      }

      if (typeof task.title !== 'string' || typeof task.description !== 'string') {
        const error = new Error(`Linha ${i + 1}: Os campos title e description devem ser strings`);
        error.status = 400;
        throw error;
      }

      if (task.title.trim().length === 0 || task.description.trim().length === 0) {
        const error = new Error(`Linha ${i + 1}: Os campos title e description não podem estar vazios`);
        error.status = 400;
        throw error;
      }

      if (task.title.length > 255 || task.description.length > 1000) {
        const error = new Error(`Linha ${i + 1}: title deve ter até 255 caracteres e description até 1000 caracteres`);
        error.status = 400;
        throw error;
      }

      validatedTasks.push(task);
    }

    return db.addTasks(validatedTasks);
  }
}

module.exports = new TaskService();
