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

// עדכון: לפחות שדה אחד. אסור לשלוח סיסמה או תפקיד
const updateUserSchema = Joi.object({
    name: Joi.string().trim().min(2).max(50),
    email: Joi.string().email(),
    phone: Joi.string().pattern(/^0\d{1,2}-?\d{7}$/),
    password: Joi.forbidden(),
    role: Joi.forbidden()
}).min(1);

// מזהה של MongoDB
const idParamSchema = Joi.object({
    id: Joi.string().hex().length(24).required()
});

module.exports = { signUpSchema, loginSchema, updateUserSchema, idParamSchema };