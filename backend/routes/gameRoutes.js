const express = require('express');
const router = express.Router();
const gameController = require('../controllers/gameController');

// In reality, use an authentication middleware here
// router.use(authMiddleware);

router.get('/events', gameController.getPendingEvents);
router.post('/events/:eventId/resolve', gameController.resolveEvent);

module.exports = router;
