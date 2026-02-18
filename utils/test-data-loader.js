const fs = require('fs');
const path = require('path');

const loadJson = (relativePath) => {
  const absolutePath = path.resolve(__dirname, '..', relativePath);
  const rawData = fs.readFileSync(absolutePath, 'utf-8');
  return JSON.parse(rawData);
};

module.exports = { loadJson };
