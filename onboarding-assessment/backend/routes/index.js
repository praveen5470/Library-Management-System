const express = require('express');
const router = express.Router();

const { getDemoData } = require('../controllers/dataController');
const { submitForm } = require('../controllers/submitController');

router.get('/data', getDemoData);
router.post('/submit', submitForm);

module.exports = router;