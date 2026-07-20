class Book {
    constructor(title, author, year) {
        this.title = title;
        this.author = author;
        this.year = year;
    } 

    set title(value) {
    if(typeof value !== "string") {
        throw new Error("Value must be a string")
    }
    this._title = value;
}
     get title() {
        return this._title
    }

   set author(value) {
    if(typeof value !== "string") {
        throw new Error("Value must be a string")
   }
   this._author = value;
   }
   get author() {
    return this._author
   }

set year(value) {
  if (typeof value !== "number") {
    throw new Error("Value must be a number");
  }
  this._year = value;
}

get year() {
  return this._year;
}
   
printInfo() {
    console.log(`Book ${this.title}, author ${this.author}, year ${this.year}`);
 }

 static findOldest(books) {
    let oldest = books [0];

    for (const book of books) {
        if (book.year < oldest.year) {
            oldest = book;
        }
    }

    return oldest;
    
 }
}

module.exports = Book;


