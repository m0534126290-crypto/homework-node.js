const Joi = require('joi');


const authorSchema = Joi.object({
    name: Joi.string().trim().min(2).max(50),
    phone: Joi.string().pattern(/^0\d{1,2}-?\d{7}$/),
    email: Joi.string().email()
});

// הוספת ספר: שם ומחיר חובה
const addBookSchema = Joi.object({
    name: Joi.string().trim().min(2).max(100).required(),
    price: Joi.number().min(0).required(),
    categories: Joi.array().items(Joi.string().trim().min(2)),
    author: authorSchema
});


const updateBookSchema = addBookSchema
    .fork(['name', 'price'], (field) => field.optional())
    .min(1);


const idParamSchema = Joi.object({
    id: Joi.string().hex().length(24).required()
});

module.exports = { addBookSchema, updateBookSchema, idParamSchema };