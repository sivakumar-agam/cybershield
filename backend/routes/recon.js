/**
 * recon.js
 * Express router for Reconnaissance endpoints
 */

const express = require('express');
const router = express.Router();
const reconController = require('../controllers/reconController');

router.post('/subdomains', reconController.discoverSubdomains);

module.exports = router;
