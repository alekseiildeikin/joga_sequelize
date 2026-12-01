const express = require('express');
const router = express.Router();
const authorcontroller = require('../controllers/author');

router.get('/author/:id', authorcontroller.getAllArticlesByAuthor);

module.exports = router;