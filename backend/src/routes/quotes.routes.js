const router = require('express').Router();
const { createQuote } = require('../controllers/quotes.controller');

router.post('/', createQuote);

module.exports = router;