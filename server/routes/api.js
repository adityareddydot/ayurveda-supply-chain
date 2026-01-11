const express = require('express');
const router = express.Router();
const eventsController = require('../controllers/events');

router.post('/collection', eventsController.recordCollectionEvent);
router.post('/processing', eventsController.recordProcessingStep);
router.post('/quality', eventsController.recordQualityTest);
router.get('/chain', eventsController.getChain);
router.get('/trace/:batchId', eventsController.getTrace);

module.exports = router;
