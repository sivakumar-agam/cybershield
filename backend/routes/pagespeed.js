/**
 * pagespeed.js
 * Express router for PageSpeed endpoints
 */

const express = require('express');
const router = express.Router();
const pagespeedController = require('../controllers/pagespeedController');

router.post('/analyze', pagespeedController.analyze);

module.exports = router;
