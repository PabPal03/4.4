const express = require('express');
const app = express();
 
const bookRoute = express.Router();
let Book = require('../model/Book');
 
// Get all Books
bookRoute.route('/').get((req, res) => {
    Book.find().then((response) => {
      res.status(200).json(response);
    })
    .catch((error) => {
      console.error(`Could not get books: ${error}`);
  })
})

// Get a single book
bookRoute.route('/read-book/:id').get((req, res) => {
  Book.findById(req.params.id).then((response) => {
    res.status(200).json(response);
  })
  .catch((error) => {
    console.error(`Could not get book: ${error}`);
  })
})

// Add a book
bookRoute.route('/add-book').post((req, res) => {
  Book.create(req.body).then(() => {
    console.log('Book added successfully.');
    res.status(200).json({ msg: 'Book added successfully.' });
  })
  .catch((error) => {
    console.error(`Could not save book: ${error}`);
  })
})

// Update a book
bookRoute.route('/update-book/:id').put((req, res) => {
  Book.findByIdAndUpdate(req.params.id, {
    $set: {
      isbn: req.body.isbn,
      title: req.body.title,
      author: req.body.author,
      description: req.body.description,
      published_year: req.body.published_year,
      publisher: req.body.publisher,
      updated_date: Date.now()
    }
  }, { new: true }).then((response) => {
    console.log('Book updated successfully.');
    res.status(200).json(response);
  })
  .catch((error) => {
    console.error(`Could not update book: ${error}`);
  })
})

// Delete a book
bookRoute.route('/delete-book/:id').delete((req, res) => {
  console.log(`Preparing to delete: ${req.params.id}`);
  Book.findByIdAndDelete(req.params.id).then(() => {
    console.log('Book deleted successfully.');
    res.status(200).json({ msg: 'Book deleted successfully.' });
  })
  .catch((error) => {
    console.error(`Could not delete book: ${error}`);
  })
})

module.exports = bookRoute;
