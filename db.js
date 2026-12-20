const books = [
    { id: 1, name: 'ספר המתכונים הראשון שלי', category: 'ספרי אפייה ובישול', price: 50, isBorrowed: false , borrowDate: null},
    { id: 2, name: 'קומיקס סבא', category: 'ספרי קומיקס', price: 20, isBorrowed: false , borrowDate: null}
];

const users = [
    { id: 1, name: 'שרה', email: 'sara@gmail.com', password: '1234' },
    { id: 2, name: 'רחל', email: 'rachel@gmail.com', password: '5678' }
];

module.exports = { books, users };