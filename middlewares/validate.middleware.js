// בודק את הנתונים לפי סכמה של Joi
// property = איפה לבדוק: 'body' (גוף הבקשה) או 'params' (הכתובת)
const validate = (schema, property = 'body') => (req, res, next) => {
    const { error, value } = schema.validate(req[property], {
        abortEarly: false,  // לאסוף את כל השגיאות, לא רק את הראשונה
        stripUnknown: true  // למחוק שדות שלא הוגדרו
    });

    if (error) {
        const err = new Error(error.details.map((d) => d.message).join(', '));
        err.status = 400;
        return next(err);
    }

    if (property === 'body') req.body = value;
    next();
};

module.exports = validate;