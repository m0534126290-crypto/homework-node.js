const express = require('express');
const { getAllUsers, signUp, login, getUserById, updateUser, deleteUser } = require('../controllers/user.controller');
const { checkAuth, checkAdmin, checkSelfOrAdmin } = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');
const { signUpSchema, loginSchema, updateUserSchema, idParamSchema } = require('../validations/user.validation');

const router = express.Router();

router.get('/', checkAuth, checkAdmin, getAllUsers);
router.post('/signup', validate(signUpSchema), signUp);
router.post('/login', validate(loginSchema), login);
router.get('/:id', checkAuth, validate(idParamSchema, 'params'), checkSelfOrAdmin, getUserById);
router.put('/:id', checkAuth, validate(idParamSchema, 'params'), checkSelfOrAdmin, validate(updateUserSchema), updateUser);
router.delete('/:id', checkAuth, validate(idParamSchema, 'params'), checkSelfOrAdmin, deleteUser);

module.exports = router;