const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();

const getBooks = () => Promise.resolve(books);

const findBooksByField = async (field, value) => {
  const searchTerm = value.toLowerCase();
  const allBooks = await getBooks();

  return Object.fromEntries(
    Object.entries(allBooks).filter(([, book]) =>
      book[field].toLowerCase().includes(searchTerm)
    )
  );
};

public_users.post("/register", (req,res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  if (isValid(username)) {
    return res.status(409).json({ message: "User already exists" });
  }

  users.push({ username, password });
  return res.status(201).json({ message: "User successfully registered" });
});

// Get the book list available in the shop
public_users.get('/',async function (req, res) {
  const allBooks = await getBooks();
  return res.status(200).json(allBooks);
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn',async function (req, res) {
  const allBooks = await getBooks();
  const book = allBooks[req.params.isbn];

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  return res.status(200).json(book);
 });
  
// Get book details based on author
public_users.get('/author/:author',async function (req, res) {
  const matchingBooks = await findBooksByField("author", req.params.author);

  if (Object.keys(matchingBooks).length === 0) {
    return res.status(404).json({ message: "No books found for this author" });
  }

  return res.status(200).json(matchingBooks);
});

// Get all books based on title
public_users.get('/title/:title',async function (req, res) {
  const matchingBooks = await findBooksByField("title", req.params.title);

  if (Object.keys(matchingBooks).length === 0) {
    return res.status(404).json({ message: "No books found with this title" });
  }

  return res.status(200).json(matchingBooks);
});

//  Get book review
public_users.get('/review/:isbn',async function (req, res) {
  const allBooks = await getBooks();
  const book = allBooks[req.params.isbn];

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  return res.status(200).json(book.reviews);
});

module.exports.general = public_users;
