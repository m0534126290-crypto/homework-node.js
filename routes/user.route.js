const express = require('express');
const { getAllUsers, signUp, login } = require('../controllers/user.controller');
const { checkAuth, checkAdmin } = require('../middlewares/auth.middleware');

const router = express.Router();

router.get('/', checkAuth, checkAdmin, getAllUsers);
router.post('/signup', signUp);
router.post('/login', login);

module.exports = router;