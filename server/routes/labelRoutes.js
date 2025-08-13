const express = require('express');
const LabelController = require('../controllers/LabelController');

const router = express.Router();

// Label routes
router.get('/', LabelController.getLabels);           // GET /api/labels
router.post('/', LabelController.createLabel);        // POST /api/labels
router.get('/:id', LabelController.getLabelById);     // GET /api/labels/:id
router.patch('/:id', LabelController.updateLabel);    // PATCH /api/labels/:id
router.delete('/:id', LabelController.deleteLabel);   // DELETE /api/labels/:id

module.exports = router;