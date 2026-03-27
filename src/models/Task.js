const { v4: uuidv4 } = require('uuid');

class Task {
  constructor(title, description) {
    this.id = uuidv4();
    this.title = title;
    this.description = description;
    this.completed = false;
    this.created_at = new Date().toISOString();
    this.updated_at = new Date().toISOString();
  }

  markCompleted() {
    this.completed = true;
    this.updated_at = new Date().toISOString();
  }

  update(title, description) {
    if (title !== undefined) this.title = title;
    if (description !== undefined) this.description = description;
    this.updated_at = new Date().toISOString();
  }

  toJSON() {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
      completed: this.completed,
      created_at: this.created_at,
      updated_at: this.updated_at
    };
  }
}

module.exports = Task;
