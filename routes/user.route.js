const express = require('express');
const { getAllUsers, signUp, login } = require('../controllers/user.controller');
const { checkAuth, checkAdmin } = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');
const { signUpSchema, loginSchema } = require('../validations/user.validation');

const router = express.Router();

router.get('/', checkAuth, checkAdmin, getAllUsers);
router.post('/signup', validate(signUpSchema), signUp);
router.post('/login', validate(loginSchema), login);

module.exports = router;