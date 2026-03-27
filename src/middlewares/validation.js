const validateTaskCreation = (req, res, next) => {
  const { title, description } = req.body;

  // Validar que os campos foram recebidos
  if (!title || !description) {
    return res.status(400).json({
      success: false,
      error: 'Os campos title e description são obrigatórios'
    });
  }

  // Validar tipos de dados
  if (typeof title !== 'string' || typeof description !== 'string') {
    return res.status(400).json({
      success: false,
      error: 'Os campos title e description devem ser strings'
    });
  }

  // Validar comprimento mínimo
  if (title.trim().length === 0 || description.trim().length === 0) {
    return res.status(400).json({
      success: false,
      error: 'Os campos title e description não podem estar vazios'
    });
  }

  // Validar comprimento máximo
  if (title.length > 255 || description.length > 1000) {
    return res.status(400).json({
      success: false,
      error: 'title deve ter até 255 caracteres e description até 1000 caracteres'
    });
  }

  next();
};

const validateTaskUpdate = (req, res, next) => {
  const { title, description } = req.body;

  // Validar que pelo menos um campo foi fornecido
  if (!title && !description) {
    return res.status(400).json({
      success: false,
      error: 'Pelo menos um dos campos (title ou description) é obrigatório'
    });
  }

  // Validar tipos de dados
  if (title && typeof title !== 'string') {
    return res.status(400).json({
      success: false,
      error: 'O campo title deve ser uma string'
    });
  }

  if (description && typeof description !== 'string') {
    return res.status(400).json({
      success: false,
      error: 'O campo description deve ser uma string'
    });
  }

  // Validar que não estejam vazios
  if (title && title.trim().length === 0) {
    return res.status(400).json({
      success: false,
      error: 'O campo title não pode estar vazio'
    });
  }

  if (description && description.trim().length === 0) {
    return res.status(400).json({
      success: false,
      error: 'O campo description não pode estar vazio'
    });
  }

  // Validar comprimento máximo
  if (title && title.length > 255) {
    return res.status(400).json({
      success: false,
      error: 'title deve ter até 255 caracteres'
    });
  }

  if (description && description.length > 1000) {
    return res.status(400).json({
      success: false,
      error: 'description deve ter até 1000 caracteres'
    });
  }

  next();
};

const validateParamId = (req, res, next) => {
  const { id } = req.params;

  // Validar que o ID foi fornecido
  if (!id) {
    return res.status(400).json({
      success: false,
      error: 'O ID da tarefa é obrigatório'
    });
  }

  // Validar formato de UUID v4
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  if (!uuidRegex.test(id)) {
    return res.status(400).json({
      success: false,
      error: 'O ID fornecido não é um UUID válido'
    });
  }

  next();
};

module.exports = {
  validateTaskCreation,
  validateTaskUpdate,
  validateParamId
};
