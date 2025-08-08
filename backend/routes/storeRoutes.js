const express = require('express');
const router = express.Router();
const storeController = require('../controllers/storeController');
const { authenticate, restrictTo } = require('../middleware/authMiddleware');

router.use(authenticate);

router.get('/', storeController.getStores);
router.post('/', restrictTo('admin'), storeController.createStore);

module.exports = router;