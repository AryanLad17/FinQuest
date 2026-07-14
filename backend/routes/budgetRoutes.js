const express = require('express');
const router = express.Router();
const budgetController = require('../controllers/budgetController');

router.get('/:userId', budgetController.getBudgets);
router.post('/', budgetController.addBudget);

module.exports = router;
