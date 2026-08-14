const express = require('express');
const router = express.Router();
const homeController = require('./src/controllers/homeController');


router.get('/', homeController.paginaInical);
router.post('/', homeController.trataPost);






module.exports = router