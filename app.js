require('dotenv').config();
const express = require('express');
const bookRouter = require('./routes/book.route');
const userRouter = require('./routes/user.route');
const cors = require('cors');
const morgan = require('morgan');
const { addCurrentDate, printDate } = require('./middlewares/date.middleware');
const { notFound, errorHandler } = require('./middlewares/error.middleware');
const connectDB = require('./config/db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));
app.use(cors());
app.use(morgan('dev'));
app.use(addCurrentDate);
app.use(printDate);

app.get('/', (req, res) => {
    res.send('Welcome to my library');
});

app.use('/books', bookRouter);
app.use('/users', userRouter);
app.use(notFound);
app.use(errorHandler);
connectDB();

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});