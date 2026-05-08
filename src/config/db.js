const fs = require('fs').promises;
const path = require('path');

function resolveDataFile(fileName) {
  return path.resolve(process.cwd(), 'src', 'data', fileName);
}

async function readData(fileName) {
  const filePath = resolveDataFile(fileName);
  const raw = await fs.readFile(filePath, 'utf8');
  return JSON.parse(raw || '[]');
}

async function writeData(fileName, data) {
  const filePath = resolveDataFile(fileName);
  const raw = JSON.stringify(data, null, 2);
  await fs.writeFile(filePath, raw, 'utf8');
}

module.exports = {
  readData,
  writeData,
};
