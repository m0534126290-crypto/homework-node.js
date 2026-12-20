const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    categories: { type: [String], default: [] },
    author: {
        name: String,
        phone: String,
        email: String
    },
    isBorrowed: { type: Boolean, default: false },
    borrowDate: { type: Date, default: null },
    image: { type: String, default: null }
});

module.exports = mongoose.model('Book', bookSchema);