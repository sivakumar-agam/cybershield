/**
 * reconController.js
 * Controller for Reconnaissance tasks
 */

const { getSubdomains } = require('../services/reconService');

async function discoverSubdomains(req, res) {
  try {
    const { url } = req.body;

    if (!url || typeof url !== 'string' || !url.startsWith('http')) {
      return res.status(400).json({ error: 'Valid website URL is required (must include http/https)' });
    }

    const subdomains = await getSubdomains(url);

    return res.json({
      url,
      subdomains,
      count: subdomains.length
    });
  } catch (error) {
    console.error('Subdomain Discovery Error:', error);
    return res.status(500).json({ error: 'Failed to discover subdomains. ' + error.message });
  }
}

module.exports = {
  discoverSubdomains
};
