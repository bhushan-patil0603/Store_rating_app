const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authenticate, restrictTo } = require('../middleware/authMiddleware');

router.use(authenticate);

router.get('/', restrictTo('admin'), userController.getUsers);
router.post('/', restrictTo('admin'), userController.createUser);
router.put('/password', userController.updatePassword);

module.exports = router;