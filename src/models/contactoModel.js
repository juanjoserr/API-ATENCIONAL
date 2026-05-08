const { readData, writeData } = require('../config/db');
const { randomUUID } = require('crypto');

const FILE_NAME = 'contactos.json';

async function findAll() {
  return await readData(FILE_NAME);
}

async function findById(id) {
  const contactos = await readData(FILE_NAME);
  return contactos.find((item) => item.id === id) || null;
}

async function create(contacto) {
  const contactos = await readData(FILE_NAME);
  const nuevoContacto = {
    id: randomUUID(),
    ...contacto,
    createdAt: new Date().toISOString(),
  };

  contactos.push(nuevoContacto);
  await writeData(FILE_NAME, contactos);

  return nuevoContacto;
}

async function update(id, updates) {
  const contactos = await readData(FILE_NAME);
  const index = contactos.findIndex((item) => item.id === id);

  if (index === -1) {
    return null;
  }

  contactos[index] = {
    ...contactos[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  await writeData(FILE_NAME, contactos);
  return contactos[index];
}

async function remove(id) {
  const contactos = await readData(FILE_NAME);
  const index = contactos.findIndex((item) => item.id === id);

  if (index === -1) {
    return false;
  }

  contactos.splice(index, 1);
  await writeData(FILE_NAME, contactos);
  return true;
}

module.exports = {
  findAll,
  findById,
  create,
  update,
  remove,
};
