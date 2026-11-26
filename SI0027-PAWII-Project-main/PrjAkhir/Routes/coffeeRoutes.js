const express = require('express');
const router = express.Router();
const coffeeController = require('../Controllers/coffeeController');

// Route untuk /api/coffees
router.get('/', coffeeController.getCoffees);

module.exports = router;