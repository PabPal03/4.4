const express = require('express');
const bookRoute = express.Router();
let Book = require('../model/Book');

bookRoute.route('/').get((req, res) => {
  Book.find().then((response) => {
    res.status(200).json(response);
  }).catch((error) => {
    console.error(`Could not get books: ${error}`);
    res.status(500).json({ error: error.message });
  });
});

bookRoute.route('/read-book/:id').get((req, res) => {
  Book.findById(req.params.id).then((response) => {
    res.status(200).json(response);
  }).catch((error) => {
    console.error(`Could not get book: ${error}`);
    res.status(500).json({ error: error.message });
  });
});

bookRoute.route('/add-book').post((req, res) => {
  Book.create(req.body).then((book) => {
    console.log('Book added successfully.');
    res.status(200).json(book);
  }).catch((error) => {
    console.error(`Could not save book: ${error}`);
    res.status(500).json({ error: error.message });
  });
});

bookRoute.route('/update-book/:id').put((req, res) => {
  Book.findByIdAndUpdate(
    req.params.id,
    {
      isbn: req.body.isbn,
      title: req.body.title,
      author: req.body.author,
      description: req.body.description,
      published_year: req.body.published_year,
      publisher: req.body.publisher,
      updated_date: Date.now()
    },
    { new: true, overwrite: false }
  ).then((book) => {
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    console.log('Book updated successfully.');
    res.status(200).json(book);
  }).catch((error) => {
    console.error(`Could not update book: ${error}`);
    res.status(500).json({ error: error.message });
  });
});

bookRoute.route('/delete-book/:id').delete((req, res) => {
  Book.findByIdAndDelete(req.params.id).then((book) => {
    console.log('Book deleted successfully.');
    res.status(200).json(book);
  }).catch((error) => {
    console.error(`Could not delete book: ${error}`);
    res.status(500).json({ error: error.message });
  });
});

module.exports = bookRoute;
