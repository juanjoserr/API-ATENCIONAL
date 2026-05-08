const clienteService = require('../services/clienteService');

async function getClientes(req, res, next) {
  try {
    const clientes = await clienteService.getAll();
    res.json(clientes);
  } catch (error) {
    next(error);
  }
}

async function getClienteById(req, res, next) {
  try {
    const { id } = req.params;
    const cliente = await clienteService.getById(id);

    if (!cliente) {
      return res.status(404).json({ error: 'Cliente no encontrado' });
    }

    res.json(cliente);
  } catch (error) {
    next(error);
  }
}

async function createCliente(req, res, next) {
  try {
    const nuevoCliente = await clienteService.create(req.body);
    res.status(201).json(nuevoCliente);
  } catch (error) {
    next(error);
  }
}

async function updateCliente(req, res, next) {
  try {
    const { id } = req.params;
    const actualizado = await clienteService.update(id, req.body);

    if (!actualizado) {
      return res.status(404).json({ error: 'Cliente no encontrado' });
    }

    res.json(actualizado);
  } catch (error) {
    next(error);
  }
}

async function deleteCliente(req, res, next) {
  try {
    const { id } = req.params;
    const deleted = await clienteService.remove(id);

    if (!deleted) {
      return res.status(404).json({ error: 'Cliente no encontrado' });
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getClientes,
  getClienteById,
  createCliente,
  updateCliente,
  deleteCliente,
};
