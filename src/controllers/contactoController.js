const contactoService = require('../services/contactoService');

async function getContactos(req, res, next) {
  try {
    const contactos = await contactoService.getAll();
    res.json(contactos);
  } catch (error) {
    next(error);
  }
}

async function getContactoById(req, res, next) {
  try {
    const { id } = req.params;
    const contacto = await contactoService.getById(id);

    if (!contacto) {
      return res.status(404).json({ error: 'Contacto no encontrado' });
    }

    res.json(contacto);
  } catch (error) {
    next(error);
  }
}

async function createContacto(req, res, next) {
  try {
    const nuevoContacto = await contactoService.create(req.body);
    res.status(201).json(nuevoContacto);
  } catch (error) {
    next(error);
  }
}

async function updateContacto(req, res, next) {
  try {
    const { id } = req.params;
    const actualizado = await contactoService.update(id, req.body);

    if (!actualizado) {
      return res.status(404).json({ error: 'Contacto no encontrado' });
    }

    res.json(actualizado);
  } catch (error) {
    next(error);
  }
}

async function deleteContacto(req, res, next) {
  try {
    const { id } = req.params;
    const deleted = await contactoService.remove(id);

    if (!deleted) {
      return res.status(404).json({ error: 'Contacto no encontrado' });
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getContactos,
  getContactoById,
  createContacto,
  updateContacto,
  deleteContacto,
};
