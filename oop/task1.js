const Book = require('./Book');
const EBook = require('./EBook');
const book1 = new Book("Dune", "Herbert", 1965);
const book2 = new Book("The Hobbit", "J.R.R. Tolkien", 1937);
const book3 = new Book("1984", "George Orwell", 1949);
const ebook1 = new EBook("Sapiens", "Yuval Noah Harari", 2011, "PDF");

book1.printInfo();
book2.printInfo();
book3.printInfo();
ebook1.printInfo();

const oldestBook = Book.findOldest([book1, book2, book3, ebook1]);
oldestBook.printInfo();

const newEbook = EBook.fromBook(book1, "EPUB");
newEbook.printInfo();