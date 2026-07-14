const express = require('express');
const router = express.Router();
const transactionController = require('../controllers/transactionController');

router.get('/:userId', transactionController.getTransactions);
router.get('/summary/:userId', transactionController.getSummary);
router.post('/', transactionController.addTransaction);

module.exports = router;
