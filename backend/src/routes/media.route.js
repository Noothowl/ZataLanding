const router = require('express').Router();
const { de } = require('zod/v4/locales');
const {obtenerImagen} = require('../controllers/media.controller');

router.get("/:filename", obtenerImagen);

module.exports = router;