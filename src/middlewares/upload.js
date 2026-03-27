// Middleware simples para upload de arquivo CSV sem dependências extras
const uploadCSV = (req, res, next) => {
  if (req.headers['content-type'] && req.headers['content-type'].includes('text/csv')) {
    let buffer = '';
    
    req.on('data', chunk => {
      buffer += chunk.toString('utf-8');
      
      // Limite de tamanho: 10MB
      if (buffer.length > 10 * 1024 * 1024) {
        req.destroy();
        res.status(413).json({
          success: false,
          error: 'Arquivo muito grande. Limite: 10MB'
        });
      }
    });

    req.on('end', () => {
      req.file = {
        buffer: Buffer.from(buffer),
        mimetype: 'text/csv'
      };
      next();
    });

    req.on('error', (error) => {
      res.status(400).json({
        success: false,
        error: 'Erro ao fazer upload do arquivo'
      });
    });
  } else {
    next();
  }
};

// Middleware para upload via multipart/form-data (sem multer)
const uploadFormData = (req, res, next) => {
  if (req.headers['content-type'] && req.headers['content-type'].includes('multipart/form-data')) {
    // Para multipart/form-data, seria necessário usar multer ou implementar parser complexo
    // Por simplicidade, retornamos erro informando o formato esperado
    return res.status(400).json({
      success: false,
      error: 'Use Content-Type: text/csv para enviar o arquivo',
      hint: 'Envie o arquivo CSV como texto puro'
    });
  }
  next();
};

module.exports = {
  uploadCSV,
  uploadFormData
};
