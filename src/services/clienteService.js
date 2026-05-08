const clienteModel = require('../models/clienteModel');

async function getAll() {
  return await clienteModel.findAll();
}

async function getById(id) {
  return await clienteModel.findById(id);
}

async function create(data) {
  if (!data || !data.nombre || !data.correo || !data.telefono || !data.empresa || !data.estado) {
    const error = new Error('Los campos nombre, correo, telefono, empresa y estado son obligatorios');
    error.status = 400;
    throw error;
  }

  return await clienteModel.create(data);
}

async function update(id, data) {
  if (!data || Object.keys(data).length === 0) {
    const error = new Error('Al menos un campo debe ser enviado para actualizar');
    error.status = 400;
    throw error;
  }

  return await clienteModel.update(id, data);
}

async function remove(id) {
  return await clienteModel.remove(id);
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};
