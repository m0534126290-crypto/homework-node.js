const jwt = require('jsonwebtoken');

// שגיאה עם קוד סטטוס
const createError = (message, status) => {
    const error = new Error(message);
    error.status = status;
    return error;
};

// בודק שנשלח טוקן תקין
const checkAuth = (req, res, next) => {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
        return next(createError('יש להתחבר כדי לבצע פעולה זו', 401));
    }

    const token = header.split(' ')[1];
    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET);
        next();
    } catch (error) {
        next(createError('הטוקן לא תקין או שפג תוקפו', 401));
    }
};

// בודק שהמשתמשת מנהלת
const checkAdmin = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return next(createError('פעולה זו מותרת למנהלת בלבד', 403));
    }
    next();
};

// מותר רק למשתמשת עצמה (לפי המזהה בכתובת) או למנהלת
const checkSelfOrAdmin = (req, res, next) => {
    if (req.user.role === 'admin' || req.user.id === req.params.id) {
        return next();
    }
    next(createError('אין הרשאה לבצע פעולה עבור משתמשת אחרת', 403));
};

module.exports = { checkAuth, checkAdmin, checkSelfOrAdmin };