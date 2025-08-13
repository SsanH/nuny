const express = require('express');
const MailController = require('../controllers/MailController');

const router = express.Router();

// Mail routes
router.get('/', MailController.getMails);                    // GET /api/mails
router.post('/', MailController.createMail);                 // POST /api/mails
router.get('/search/:query', MailController.searchMails);    // GET /api/mails/search/:query
router.get('/:id', MailController.getMailById);              // GET /api/mails/:id
router.patch('/:id', MailController.updateMail);             // PATCH /api/mails/:id
router.delete('/:id', MailController.deleteMail);            // DELETE /api/mails/:id

module.exports = router;