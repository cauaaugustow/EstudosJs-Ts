const express = require('express');
const router = express.Router();
const homeController = require('./src/controllers/homeController');


router.get('/', homeController.paginaInical);
router.get('/sobrenome', homeController.meuNome);
router.post('/', homeController.trataPost);
router.post('/sobrenome', homeController.sobreNome);




module.exports = router