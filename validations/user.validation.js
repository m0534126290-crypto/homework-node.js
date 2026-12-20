const Joi = require('joi');

// הרשמה
const signUpSchema = Joi.object({
    name: Joi.string().trim().min(2).max(50).required(),
    email: Joi.string().email().required(),
    phone: Joi.string().pattern(/^0\d{1,2}-?\d{7}$/),
    password: Joi.string().min(4).max(30).required()
});

// התחברות
const loginSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
});

module.exports = { signUpSchema, loginSchema };