// מוסיף לכל בקשה את התאריך והשעה
const addCurrentDate = (req, res, next) => {
    req.currentDate = new Date();
    next();
};

// מדפיס את התאריך בבקשות GET בלבד
const printDate = (req, res, next) => {
    if (req.method === 'GET') {
        console.log(`בקשה בתאריך: ${req.currentDate.toLocaleString('he-IL')}`);
    }
    next();
};

module.exports = { addCurrentDate, printDate };