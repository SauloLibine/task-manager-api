const { parse } = require('csv-parse/sync');
const { Readable } = require('stream');
const { parse: parseStream } = require('csv-parse');

// Parser síncrono para strings
const parseCSV = (fileContent) => {
  return new Promise((resolve, reject) => {
    try {
      const records = parse(fileContent, {
        columns: true,
        skip_empty_lines: true,
        trim: true,
        relax_column_count: true
      });

      // Validar que o CSV tem as colunas necessárias
      if (records.length === 0) {
        return resolve([]);
      }

      // Verificar se as colunas necessárias existem
      const firstRecord = records[0];
      if (!firstRecord.title || !firstRecord.description) {
        const error = new Error('O CSV deve conter as colunas: title, description');
        error.status = 400;
        return reject(error);
      }

      resolve(records);
    } catch (error) {
      error.status = 400;
      reject(error);
    }
  });
};

// Parser para streams (para arquivos grandes)
const parseCSVStream = (fileStream) => {
  return new Promise((resolve, reject) => {
    const records = [];
    let isFirstRecord = true;

    const parser = fileStream.pipe(parseStream({
      columns: true,
      skip_empty_lines: true,
      trim: true,
      relax_column_count: true
    }));

    parser.on('readable', function() {
      let record;
      while ((record = parser.read()) !== null) {
        // Validar que tem as colunas necessárias
        if (isFirstRecord && (!record.title || !record.description)) {
          const error = new Error('O CSV deve conter as colunas: title, description');
          error.status = 400;
          parser.destroy();
          return reject(error);
        }
        isFirstRecord = false;
        records.push(record);
      }
    });

    parser.on('error', (error) => {
      error.status = 400;
      reject(error);
    });

    parser.on('end', () => {
      resolve(records);
    });
  });
};

// Parser que cria um stream a partir de um buffer
const parseCSVFromBuffer = (buffer) => {
  const readable = Readable.from([buffer]);
  return parseCSVStream(readable);
};

module.exports = {
  parseCSV,
  parseCSVStream,
  parseCSVFromBuffer
};
