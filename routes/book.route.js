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
const validate = require('../middlewares/validate.middleware');
const { addBookSchema, updateBookSchema, idParamSchema } = require('../validations/book.validation');

const router = express.Router();

router.get('/', getAllBooks);
router.get('/:id', validate(idParamSchema, 'params'), getBookById);
router.post('/', checkAuth, checkAdmin, validate(addBookSchema), addBook);
router.put('/:id', checkAuth, checkAdmin, validate(idParamSchema, 'params'), validate(updateBookSchema), updateBook);
router.delete('/:id', checkAuth, checkAdmin, validate(idParamSchema, 'params'), deleteBook);
router.patch('/:id/borrow', checkAuth, validate(idParamSchema, 'params'), borrowBook);
router.patch('/:id/return', checkAuth, validate(idParamSchema, 'params'), returnBook);

module.exports = router;