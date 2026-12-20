
const User = require('../models/user.model');
const generateToken = require('../utils/generateToken');

// שגיאה עם קוד סטטוס
const createError = (message, status) => {
    const error = new Error(message);
    error.status = status;
    return error;
};

// כל המשתמשים
const getAllUsers = async (req, res, next) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (error) {
        next(error);
    }
};

// הרשמה
const signUp = async (req, res, next) => {
    try {
        const { name, email, phone, password } = req.body;
        const newUser = await User.create({ name, email, phone, password });
        res.status(201).json({ user: newUser, token: generateToken(newUser) });
    } catch (error) {
        // 11000 = הערך כבר קיים (האימייל תפוס)
        if (error.code === 11000) {
            return next(createError('האימייל כבר רשום', 409));
        }
        next(error);
    }
};

// התחברות
const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return next(createError('יש להזין אימייל וסיסמה', 400));
        }

        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user || !(await user.comparePassword(password))) {
            return next(createError('אימייל או סיסמה שגויים', 401));
        }

        res.json({ user, token: generateToken(user) });
    } catch (error) {
        next(error);
    }
};

// משתמשת אחת לפי מזהה
const getUserById = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return next(createError('המשתמשת לא נמצאה', 404));
        res.json(user);
    } catch (error) {
        next(error);
    }
};

// עדכון פרטי משתמשת (בלי סיסמה ובלי תפקיד)
const updateUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return next(createError('המשתמשת לא נמצאה', 404));

        const { name, email, phone } = req.body;
        if (name !== undefined) user.name = name;
        if (email !== undefined) user.email = email;
        if (phone !== undefined) user.phone = phone;

        await user.save();
        res.json(user);
    } catch (error) {
        if (error.code === 11000) {
            return next(createError('האימייל כבר רשום', 409));
        }
        next(error);
    }
};

// מחיקת משתמשת
const deleteUser = async (req, res, next) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) return next(createError('המשתמשת לא נמצאה', 404));
        res.json({ message: 'המשתמשת נמחקה' });
    } catch (error) {
        next(error);
    }
};

module.exports = { getAllUsers, signUp, login, getUserById, updateUser, deleteUser };