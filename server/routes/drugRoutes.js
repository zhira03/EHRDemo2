const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/authMiddleware');
const drugController = require('../controllers/drugController');

router.get('/', auth, drugController.getAllDrugs);
router.get('/:id', auth, drugController.getDrug);
router.post('/check-interactions', auth, drugController.checkInteractions);
router.post('/', auth, authorize('admin'), drugController.createDrug);

module.exports = router;
