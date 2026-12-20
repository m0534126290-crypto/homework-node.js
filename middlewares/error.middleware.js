// כתובת שלא קיימת
const notFound = (req, res, next) => {
    const error = new Error(`הכתובת ${req.originalUrl} לא קיימת`);
    error.status = 404;
    next(error);
};

// טיפול בכל השגיאות
const errorHandler = (err, req, res, next) => {
    const status = err.status || 500;
    res.status(status).json({ error: err.message || 'שגיאה בשרת', status });
};

module.exports = { notFound, errorHandler };