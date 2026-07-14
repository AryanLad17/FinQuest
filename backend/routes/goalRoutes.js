const express = require('express');
const router = express.Router();
const goalController = require('../controllers/goalController');

router.get('/:userId', goalController.getGoals);
router.post('/', goalController.addGoal);
router.post('/:goalId/contribute', goalController.contribute);

module.exports = router;
