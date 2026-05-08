const contactoModel = require('../models/contactoModel');

async function getAll() {
  return await contactoModel.findAll();
}

async function getById(id) {
  return await contactoModel.findById(id);
}

async function create(data) {
  if (!data || !data.nombre || !data.correo || !data.telefono || !data.empresa || !data.estado) {
    const error = new Error('Los campos nombre, correo, telefono, empresa y estado son obligatorios');
    error.status = 400;
    throw error;
  }

  return await contactoModel.create(data);
}

async function update(id, data) {
  if (!data || Object.keys(data).length === 0) {
    const error = new Error('Al menos un campo debe ser enviado para actualizar');
    error.status = 400;
    throw error;
  }

  return await contactoModel.update(id, data);
}

async function remove(id) {
  return await contactoModel.remove(id);
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};
