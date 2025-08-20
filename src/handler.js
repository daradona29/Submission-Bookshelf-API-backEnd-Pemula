const bookshelf = require('./bookshelf');
const { nanoid } = require('nanoid');

const addBook = (request, h) => {
    try {
        const bookData = request.payload;
        const { name, year, author, summary, publisher, pageCount, readPage, reading } = bookData;

        if (!name) {
            return h.response({
                status: 'fail',
                message: 'Gagal menambahkan buku. Mohon isi nama buku',
            }).code(400);
        }

        if (readPage > pageCount) {
            return h.response({
                status: 'fail',
                message: 'Gagal menambahkan buku. readPage tidak boleh lebih besar dari pageCount'
            }).code(400);
        }

        const currentTime = new Date().toISOString();
        const newBook = {
            id: nanoid(16),
            name,
            year,
            author,
            summary,
            publisher,
            pageCount,
            readPage,
            finished: pageCount === readPage,
            reading,
            insertedAt: currentTime,
            updatedAt: currentTime,
        };
        bookshelf.push(newBook);

        const isAdded = bookshelf.some(book => book.id === newBook.id);
        if (isAdded) {
            return h.response({
                status: 'success',
                message: 'Buku berhasil ditambahkan',
                data: {
                    bookId: newBook.id,
                },
            }).code(201);
        } else {
            throw new Error('Gagal menambahkan buku');
        }
    } catch (error) {
        console.error(error);
        return h.response({
            status: 'error',
            message: 'Terjadi kesalahan saat menambahkan buku',
        }).code(500);
    }
};

const getListBooks = (request, h) => {
    try {
        const { name, reading, finished } = request.query;
        let books = bookshelf;

        if (name) {
            books = books.filter(book => book.name.toLowerCase().includes(name.toLowerCase()));
        }
        if (reading !== undefined) {
            books = books.filter(book => Number(book.reading) === Number(reading));
        }
        if (finished !== undefined) {
            books = books.filter(book => Number(book.finished) === Number(finished));
        }

        return h.response({
            status: 'success',
            data: {
                books: books.map(({ id, name, publisher }) => ({ id, name, publisher })),
            },
        }).code(200);
    } catch (error) {
        console.error(error);
        return h.response({
            status: 'error',
            message: 'Terjadi kesalahan saat mengambil data buku',
        }).code(500);
    }
};

const getDetailBookById = (request, h) => {
    try {
        const { id } = request.params;
        const book = bookshelf.find(b => b.id === id);

        if (book) {
            return h.response({
                status: 'success',
                data: {
                    book,
                },
            }).code(200);
        } else {
            return h.response({
                status: 'fail',
                message: 'Buku tidak ditemukan',
            }).code(404);
        }
    } catch (error) {
        console.error(error);
        return h.response({
            status: 'error',
            message: 'Terjadi kesalahan saat mengambil data buku',
        }).code(500);
    }
};

const editBookById = (request, h) => {
    try {
        const { id } = request.params;
        const bookData = request.payload;
        const { name, year, author, summary, publisher, pageCount, readPage, reading } = bookData;

        if (!name) {
            return h.response({
                status: 'fail',
                message: 'Gagal memperbarui buku. Mohon isi nama buku',
            }).code(400);
        }

        if (readPage > pageCount) {
            return h.response({
                status: 'fail',
                message: 'Gagal memperbarui buku. readPage tidak boleh lebih besar dari pageCount',
            }).code(400);
        }

        const bookIndex = bookshelf.findIndex(book => book.id === id);
        if (bookIndex !== -1) {
            bookshelf[bookIndex] = {
                ...bookshelf[bookIndex],
                ...bookData,
                updatedAt: new Date().toISOString(),
            };

            return h.response({
                status: 'success',
                message: 'Buku berhasil diperbarui',
            }).code(200);
        } else {
            return h.response({
                status: 'fail',
                message: 'Gagal memperbarui buku. Id tidak ditemukan',
            }).code(404);
        }
    } catch (error) {
        console.error(error);
        return h.response({
            status: 'error',
            message: 'Terjadi kesalahan saat memperbarui buku',
        }).code(500);
    }
};

const deleteBookById = (request, h) => {
    try {
        const { id } = request.params;
        const bookIndex = bookshelf.findIndex(book => book.id === id);

        if (bookIndex !== -1) {
            bookshelf.splice(bookIndex, 1);
            return h.response({
                status: 'success',
                message: 'Buku berhasil dihapus',
            }).code(200);
        } else {
            return h.response({
                status: 'fail',
                message: 'Buku gagal dihapus. Id tidak ditemukan',
            }).code(404);
        }
    } catch (error) {
        console.error(error);
        return h.response({
            status: 'error',
            message: 'Terjadi kesalahan saat menghapus buku',
        }).code(500);
    }
};

module.exports = {
    addBook,
    getListBooks,
    getDetailBookById,
    editBookById,
    deleteBookById,
};
