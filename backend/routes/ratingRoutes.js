const express = require('express');
const router = express.Router();
const ratingController = require('../controllers/ratingController');
const { authenticate, restrictTo } = require('../middleware/authMiddleware');

router.use(authenticate);

router.post('/', restrictTo('normal'), ratingController.submitRating);
router.get('/store/:storeId', restrictTo('store_owner'), ratingController.getStoreRatings);

module.exports = router;