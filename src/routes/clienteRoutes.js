const express = require('express');
const clienteController = require('../controllers/clienteController');
const { validateResource } = require('../middleware/validateResourceMiddleware');

const router = express.Router();

router.get('/', clienteController.getClientes);
router.get('/:id', clienteController.getClienteById);
router.post('/', validateResource(['nombre', 'correo', 'telefono', 'empresa', 'estado']), clienteController.createCliente);
router.put('/:id', clienteController.updateCliente);
router.delete('/:id', clienteController.deleteCliente);

module.exports = router;
