const express = require('express');

const router = express.Router();
const fileUploader = require('express-fileupload')
const {createBook, updateBook, deleteBook, getOneBooks} = require('../controller/bookController.js');

router.post("/book",fileUploader(), createBook);
router.patch("/book/:id",fileUploader(), updateBook);
router.delete("/book/:id",fileUploader(), deleteBook);
router.get("/book/:id",fileUploader(), getOneBooks);


module.exports = router;