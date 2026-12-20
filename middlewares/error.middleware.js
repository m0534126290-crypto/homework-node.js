// כתובת שלא קיימת
const notFound = (req, res, next) => {
    const error = new Error(`הכתובת ${req.originalUrl} לא קיימת`);
    error.status = 404;
    next(error);
};

// טיפול בכל השגיאות
// טיפול בכל השגיאות
const errorHandler = (err, req, res, next) => {
    // מזהה לא תקין או נתונים שלא עומדים בתבנית = בקשה לא תקינה
    const isBadRequest = err.name === 'CastError' || err.name === 'ValidationError';
    const status = err.status || (isBadRequest ? 400 : 500);
    res.status(status).json({ error: err.message || 'שגיאה בשרת', status });
};

module.exports = { notFound, errorHandler };