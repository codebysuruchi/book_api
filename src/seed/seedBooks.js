require("dotenv").config();
const mongoose = require("mongoose");
const Book = require("../models/Book");


const books = [
{ name: "Atomic Habits", description: "Habits book", author: "James Clear", publishDate: "2018-10-16" },
{ name: "Deep Work", description: "Focus book", author: "Cal Newport", publishDate: "2016-01-05" },
{ name: "Clean Code", description: "Coding best practices", author: "Robert Martin", publishDate: "2008-08-01" },
{ name: "The Pragmatic Programmer", description: "Software craftsmanship", author: "Andrew Hunt", publishDate: "1999-10-30" },
{ name: "You Don’t Know JS", description: "JavaScript deep dive", author: "Kyle Simpson", publishDate: "2015-12-27" }
];


(async () => {
await mongoose.connect(process.env.MONGO_URI);
await Book.deleteMany();
await Book.insertMany(books);
console.log("Seed data inserted");
process.exit();
})();