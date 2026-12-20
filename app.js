const express = require('express');
const { books } = require('./db');

const app = express();
const PORT = 3000;
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Welcome to my library');
});

app.get('/books', (req, res) => {
    res.json(books);
});

app.get('/books/:id', (req, res) => {
    const id = Number(req.params.id);
    const book = books.find((b) => b.id === id);

    if (!book) {
        return res.status(404).json({ message: 'הספר לא נמצא' });
    }

    res.json(book);
});

app.post('/books', (req, res) => {
    const { name, category, price } = req.body;

    if (!name || !category || !price) {
        return res.status(400).json({ message: 'חסרים פרטים על הספר' });
    }

    const id = Math.max(0, ...books.map((b) => b.id)) + 1;
    const newBook = { id, name, category, price, isBorrowed: false, borrowDate: null };    books.push(newBook);
    res.status(201).json(newBook);
});

app.put('/books/:id', (req, res) => {
    const id = Number(req.params.id);
    const book = books.find((b) => b.id === id);

    if (!book) {
        return res.status(404).json({ message: 'הספר לא נמצא' });
    }

    const { name, category, price } = req.body;
    if (name) book.name = name;
    if (category) book.category = category;
    if (price) book.price = price;

    res.json(book);
});

app.delete('/books/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = books.findIndex((b) => b.id === id);

    if (index === -1) {
        return res.status(404).json({ message: 'הספר לא נמצא' });
    }

    books.splice(index, 1);
    res.json({ message: 'הספר נמחק' });
});

app.patch('/books/:id/borrow', (req, res) => {
    const book = books.find((b) => b.id === Number(req.params.id));

    if (!book) {
        return res.status(404).json({ message: 'הספר לא נמצא' });
    }
    if (book.isBorrowed) {
        return res.status(400).json({ message: 'הספר כבר מושאל' });
    }

    book.isBorrowed = true;
    book.borrowDate = new Date();
    res.json(book);
});

app.patch('/books/:id/return', (req, res) => {
    const book = books.find((b) => b.id === Number(req.params.id));

    if (!book) {
        return res.status(404).json({ message: 'הספר לא נמצא' });
    }
    if (!book.isBorrowed) {
        return res.status(400).json({ message: 'הספר לא מושאל' });
    }

    book.isBorrowed = false;
    book.borrowDate = null;
    res.json(book);
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});