const multer = require('multer');
const path = require('path');
const fs = require('fs');

// התיקייה שבה נשמרות התמונות (נוצרת אם לא קיימת)
const uploadDir = path.join(__dirname, '..', 'public', 'images');
fs.mkdirSync(uploadDir, { recursive: true });

// איפה ובאיזה שם לשמור את הקובץ
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        cb(null, `${req.params.id}-${Date.now()}${ext}`);
    }
});

// מקבל רק קבצי תמונה
const fileFilter = (req, file, cb) => {
    if (!file.mimetype.startsWith('image/')) {
        const error = new Error('מותר להעלות קבצי תמונה בלבד');
        error.status = 400;
        return cb(error);
    }
    cb(null, true);
};

const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 1024 * 1024 } // עד 1MB
});

// מקבל קובץ אחד מהשדה image, ומתרגם שגיאות של multer להודעה ברורה
const uploadImage = (req, res, next) => {
    upload.single('image')(req, res, (error) => {
        if (error && error.code === 'LIMIT_FILE_SIZE') {
            error.message = 'הקובץ גדול מדי, המקסימום הוא 1MB';
        }
        if (error && error.name === 'MulterError') error.status = 400;
        next(error);
    });
};

module.exports = uploadImage;