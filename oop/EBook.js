const Book = require('./Book');
class EBook extends Book {
    constructor(title, author, year, fileFormat) {
       super(title, author, year);
       this.fileFormat = fileFormat;
}
printInfo() {
    super.printInfo();
    console.log(`Format: ${this.fileFormat}`);
}

set fileFormat(value) {
  if (typeof value !== "string") {
    throw new Error("Value must be a string");
  }
  this._fileFormat = value;
}

get fileFormat() {
  return this._fileFormat;
}
  static fromBook(book, fileFormat) {
    return new EBook(book.title, book.author, book.year ,fileFormat);
  }
}


module.exports = EBook;