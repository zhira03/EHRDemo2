const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/authMiddleware');
const collaborationController = require('../controllers/collaborationController');

router.post('/', auth, collaborationController.createCollaboration);
router.post('/:id/accept', auth, collaborationController.acceptCollaboration);
router.post('/:id/message', auth, collaborationController.addMessage);
router.get('/prescription/:prescriptionId', auth, collaborationController.getCollaborationByPrescription);
router.get('/', auth, collaborationController.getUserCollaborations);

module.exports = router;
