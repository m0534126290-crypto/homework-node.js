const express = require('express');
const {
    getAllBooks,
    getBookById,
    addBook,
    updateBook,
    deleteBook,
    borrowBook,
    returnBook
} = require('../controllers/book.controller');
const { checkAuth, checkAdmin } = require('../middlewares/auth.middleware');

const router = express.Router();

router.get('/', getAllBooks);
router.get('/:id', getBookById);
router.post('/', checkAuth, checkAdmin, addBook);
router.put('/:id', checkAuth, checkAdmin, updateBook);
router.delete('/:id', checkAuth, checkAdmin, deleteBook);
router.patch('/:id/borrow', checkAuth, borrowBook);
router.patch('/:id/return', checkAuth, returnBook);

module.exports = router;