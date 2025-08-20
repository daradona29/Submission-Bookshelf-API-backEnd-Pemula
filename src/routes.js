const {
    addBook,
    getListBooks,
    getDetailBookById,
    editBookById,
    deleteBookById,
} = require('./handler');

const routes = [
    {
        method: 'POST',
        path: '/books',
        handler: addBook,
    },
    {
        method: 'GET',
        path: '/books',
        handler: getListBooks,
    },
    {
        method: 'GET',
        path: '/books/{id}',
        handler: getDetailBookById,
    },
    {
        method: 'PUT',
        path: '/books/{id}',
        handler: editBookById,
    },
    {
        method: 'DELETE',
        path: '/books/{id}',
        handler: deleteBookById,
    },
];

module.exports = routes;