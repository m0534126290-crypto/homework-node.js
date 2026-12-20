const { users } = require('../db');

// מחזיר את המשתמש בלי הסיסמה
const hidePassword = ({ password, ...rest }) => rest;

// כל המשתמשים
const getAllUsers = (req, res) => {
    res.json(users.map(hidePassword));
};

// הרשמה
const signUp = (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ message: 'חסרים פרטים להרשמה' });
    }
    if (users.some((u) => u.email === email)) {
        return res.status(409).json({ message: 'האימייל כבר רשום' });
    }

    const id = Math.max(0, ...users.map((u) => u.id)) + 1;
    const newUser = { id, name, email, password };
    users.push(newUser);

    res.status(201).json(hidePassword(newUser));
};

// התחברות
const login = (req, res) => {
    const { email, password } = req.body;
    const user = users.find((u) => u.email === email && u.password === password);

    if (!user) {
        return res.status(401).json({ message: 'אימייל או סיסמה שגויים' });
    }

    res.json(hidePassword(user));
};

module.exports = { getAllUsers, signUp, login };