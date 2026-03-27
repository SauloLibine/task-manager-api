const fs = require('fs').promises;
const path = require('path');
const Task = require('./Task');

const DATABASE_PATH = path.join(__dirname, '../../data/tasks.json');

class Database {
  constructor() {
    this.tasks = [];
  }

  async loadTasks() {
    try {
      const data = await fs.readFile(DATABASE_PATH, 'utf-8');
      this.tasks = JSON.parse(data || '[]');
      console.log(`[DB] Carregadas ${this.tasks.length} tarefas do arquivo`);
    } catch (error) {
      if (error.code === 'ENOENT') {
        console.log('[DB] Arquivo de banco de dados não encontrado. Iniciando com tarefas vazias.');
        this.tasks = [];
        await this.saveTasks();
      } else {
        console.error('[DB] Erro ao carregar tarefas:', error.message);
      }
    }
  }

  async saveTasks() {
    try {
      await fs.writeFile(DATABASE_PATH, JSON.stringify(this.tasks, null, 2), 'utf-8');
    } catch (error) {
      console.error('[DB] Erro ao salvar tarefas:', error.message);
    }
  }

  async getAllTasks() {
    return this.tasks;
  }

  async getTaskById(id) {
    return this.tasks.find(task => task.id === id);
  }

  async createTask(title, description) {
    const task = new Task(title, description);
    this.tasks.push(task.toJSON());
    await this.saveTasks();
    return task.toJSON();
  }

  async updateTask(id, title, description) {
    const task = this.tasks.find(task => task.id === id);
    if (!task) return null;

    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    task.updated_at = new Date().toISOString();

    await this.saveTasks();
    return task;
  }

  async completeTask(id) {
    const task = this.tasks.find(task => task.id === id);
    if (!task) return null;

    task.completed = true;
    task.updated_at = new Date().toISOString();

    await this.saveTasks();
    return task;
  }

  async deleteTask(id) {
    const index = this.tasks.findIndex(task => task.id === id);
    if (index === -1) return false;

    this.tasks.splice(index, 1);
    await this.saveTasks();
    return true;
  }

  async addTasks(tasksArray) {
    const createdTasks = [];
    for (const taskData of tasksArray) {
      const task = new Task(taskData.title, taskData.description);
      const taskJSON = task.toJSON();
      this.tasks.push(taskJSON);
      createdTasks.push(taskJSON);
    }
    await this.saveTasks();
    return createdTasks;
  }

  async filterTasks(filters = {}) {
    let filtered = [...this.tasks];

    if (filters.title) {
      const titleLower = filters.title.toLowerCase();
      filtered = filtered.filter(task => 
        task.title.toLowerCase().includes(titleLower)
      );
    }

    if (filters.description) {
      const descLower = filters.description.toLowerCase();
      filtered = filtered.filter(task => 
        task.description.toLowerCase().includes(descLower)
      );
    }

    if (filters.completed !== undefined) {
      filtered = filtered.filter(task => task.completed === filters.completed);
    }

    return filtered;
  }

  async paginateTasks(page = 1, pageSize = 10) {
    const start = (page - 1) * pageSize;
    const end = start + pageSize;

    return {
      data: this.tasks.slice(start, end),
      pagination: {
        page,
        pageSize,
        total: this.tasks.length,
        pages: Math.ceil(this.tasks.length / pageSize)
      }
    };
  }

  async getTasksByPage(filters = {}, page = 1, pageSize = 10) {
    let filtered = await this.filterTasks(filters);
    
    const start = (page - 1) * pageSize;
    const end = start + pageSize;

    return {
      data: filtered.slice(start, end),
      pagination: {
        page,
        pageSize,
        total: filtered.length,
        pages: Math.ceil(filtered.length / pageSize)
      }
    };
  }
}

// Singleton pattern para usar uma única instância do banco de dados
let databaseInstance = null;

async function getDatabase() {
  if (!databaseInstance) {
    databaseInstance = new Database();
    await databaseInstance.loadTasks();
  }
  return databaseInstance;
}

module.exports = { Database, getDatabase };
