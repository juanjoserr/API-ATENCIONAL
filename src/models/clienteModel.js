const { readData, writeData } = require('../config/db');
const { randomUUID } = require('crypto');

const FILE_NAME = 'clientes.json';

async function findAll() {
  return await readData(FILE_NAME);
}

async function findById(id) {
  const clientes = await readData(FILE_NAME);
  return clientes.find((item) => item.id === id) || null;
}

async function create(cliente) {
  const clientes = await readData(FILE_NAME);
  const nuevoCliente = {
    id: randomUUID(),
    ...cliente,
    createdAt: new Date().toISOString(),
  };

  clientes.push(nuevoCliente);
  await writeData(FILE_NAME, clientes);

  return nuevoCliente;
}

async function update(id, updates) {
  const clientes = await readData(FILE_NAME);
  const index = clientes.findIndex((item) => item.id === id);

  if (index === -1) {
    return null;
  }

  clientes[index] = {
    ...clientes[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  await writeData(FILE_NAME, clientes);
  return clientes[index];
}

async function remove(id) {
  const clientes = await readData(FILE_NAME);
  const index = clientes.findIndex((item) => item.id === id);

  if (index === -1) {
    return false;
  }

  clientes.splice(index, 1);
  await writeData(FILE_NAME, clientes);
  return true;
}

module.exports = {
  findAll,
  findById,
  create,
  update,
  remove,
};
