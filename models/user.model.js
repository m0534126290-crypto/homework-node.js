const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String },
    password: { type: String, required: true, minlength: 4 },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    registrationDate: { type: Date, default: Date.now }
});

// הצפנת הסיסמה לפני שמירה
userSchema.pre('save', async function () {
    if (!this.isModified('password')) return;
    this.password = await bcrypt.hash(this.password, 10);
});

// בדיקה אם סיסמה שהוקלדה תואמת לסיסמה המוצפנת
userSchema.methods.comparePassword = function (password) {
    return bcrypt.compare(password, this.password);
};

// מה נשלח החוצה: בלי סיסמה
userSchema.set('toJSON', {
    transform: (doc, ret) => {
        delete ret.password;
        delete ret.__v;
        return ret;
    }
});

module.exports = mongoose.model('User', userSchema);