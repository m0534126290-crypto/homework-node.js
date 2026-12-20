const express = require('express');
const bookRouter = require('./routes/book.route');
const userRouter = require('./routes/user.route');

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Welcome to my library');
});

app.use('/books', bookRouter);
app.use('/users', userRouter);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});