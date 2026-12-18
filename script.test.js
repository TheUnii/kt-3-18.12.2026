const { test } = require('node:test');
const assert = require('node:assert');
const { Book, EBook } = require('./scripts');

test('Book', () => {
    const book = new Book('Лжец', 'Стив Кавана');

    assert.strictEqual(book.getInfo(), 'Лжец - Стив Кавана');

    book.changeTitle('Эдди Флин');

    assert.strictEqual(book.title, 'Эдди Флин');
});

test('EBook', () => {
    const book = new EBook('Донна Тартт', 'Тайная История', 'pdf');

    assert.strictEqual(book.getInfo(), 'Донна Тартт - Тайная История');
    assert.strictEqual(book.getFileName(), 'Донна Тартт.pdf');
});
