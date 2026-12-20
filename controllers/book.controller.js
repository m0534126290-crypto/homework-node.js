
const Book = require('../models/book.model');

// שגיאה עם קוד סטטוס
const createError = (message, status) => {
    const error = new Error(message);
    error.status = status;
    return error;
};

// כל הספרים
const getAllBooks = async (req, res, next) => {
    try {
        const books = await Book.find();
        res.json(books);
    } catch (error) {
        next(error);
    }
};

// ספר אחד לפי מזהה
const getBookById = async (req, res, next) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) return next(createError('הספר לא נמצא', 404));
        res.json(book);
    } catch (error) {
        next(error);
    }
};

// הוספת ספר
const addBook = async (req, res, next) => {
    try {
        const { name, price, categories, author } = req.body;
        const newBook = await Book.create({ name, price, categories, author });
        res.status(201).json(newBook);
    } catch (error) {
        next(error);
    }
};

// עדכון ספר
const updateBook = async (req, res, next) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) return next(createError('הספר לא נמצא', 404));

        const { name, price, categories, author } = req.body;
        if (name !== undefined) book.name = name;
        if (price !== undefined) book.price = price;
        if (categories !== undefined) book.categories = categories;
        if (author !== undefined) book.author = author;

        await book.save();
        res.json(book);
    } catch (error) {
        next(error);
    }
};

// מחיקת ספר
const deleteBook = async (req, res, next) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);
        if (!book) return next(createError('הספר לא נמצא', 404));
        res.json({ message: 'הספר נמחק', book });
    } catch (error) {
        next(error);
    }
};

// השאלת ספר
const borrowBook = async (req, res, next) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) return next(createError('הספר לא נמצא', 404));
        if (book.isBorrowed) return next(createError('הספר כבר מושאל', 400));

        book.isBorrowed = true;
        book.borrowDate = new Date();
        await book.save();
        res.json(book);
    } catch (error) {
        next(error);
    }
};

// החזרת ספר
const returnBook = async (req, res, next) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) return next(createError('הספר לא נמצא', 404));
        if (!book.isBorrowed) return next(createError('הספר לא מושאל', 400));

        book.isBorrowed = false;
        book.borrowDate = null;
        await book.save();
        res.json(book);
    } catch (error) {
        next(error);
    }
};

// העלאת תמונה לספר
const uploadBookImage = async (req, res, next) => {
    try {
        if (!req.file) return next(createError('לא נשלח קובץ תמונה', 400));

        const book = await Book.findById(req.params.id);
        if (!book) return next(createError('הספר לא נמצא', 404));

        book.image = `/images/${req.file.filename}`;
        await book.save();
        res.json(book);
    } catch (error) {
        next(error);
    }
};

module.exports = { getAllBooks, getBookById, addBook, updateBook, deleteBook, borrowBook, returnBook, uploadBookImage };