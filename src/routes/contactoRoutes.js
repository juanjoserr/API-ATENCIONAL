const express = require('express');
const contactoController = require('../controllers/contactoController');
const { validateResource } = require('../middleware/validateResourceMiddleware');

const router = express.Router();

router.get('/', contactoController.getContactos);
router.get('/:id', contactoController.getContactoById);
router.post('/', validateResource(['nombre', 'correo', 'telefono', 'empresa', 'estado']), contactoController.createContacto);
router.put('/:id', contactoController.updateContacto);
router.delete('/:id', contactoController.deleteContacto);

module.exports = router;
