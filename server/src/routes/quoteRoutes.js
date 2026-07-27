const express = require('express');
const router = express.Router();
const quoteController = require('../controllers/quoteController');

router.get('/', quoteController.getAllQuotes);
router.post('/', quoteController.saveCustomQuote);

module.exports = router;
