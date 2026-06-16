/**
 * pagespeedController.js
 * Controller for Website Performance Analyzer
 */

const { analyzeUrl } = require('../services/pagespeedService');

function mapGoogleResponseToDto(url, data) {
  const lighthouseResult = data.lighthouseResult;
  if (!lighthouseResult) {
    throw new Error("Invalid response from Google PageSpeed API");
  }

  const { categories, audits } = lighthouseResult;

  // Extract Scores (Lighthouse returns 0.0 to 1.0, we want 0 to 100)
  const scores = {
    performance: Math.round((categories.performance?.score || 0) * 100),
    seo: Math.round((categories.seo?.score || 0) * 100),
    accessibility: Math.round((categories.accessibility?.score || 0) * 100),
    bestPractices: Math.round((categories['best-practices']?.score || 0) * 100)
  };

  // Extract Core Web Vitals and other performance metrics
  const coreWebVitals = {
    lcp: audits['largest-contentful-paint']?.displayValue || 'N/A',
    cls: audits['cumulative-layout-shift']?.displayValue || 'N/A',
    inp: audits['interaction-to-next-paint']?.displayValue || 'N/A',
    fcp: audits['first-contentful-paint']?.displayValue || 'N/A',
    tbt: audits['total-blocking-time']?.displayValue || 'N/A',
    speedIndex: audits['speed-index']?.displayValue || 'N/A'
  };

  // Extract Opportunities (things that can improve performance)
  const opportunities = [];
  const diagnostics = [];

  if (audits) {
    Object.values(audits).forEach(audit => {
      // Typically opportunities have a numeric value for potential savings
      if (audit.details && audit.details.type === 'opportunity' && audit.score !== 1 && audit.score !== null) {
        opportunities.push({
          id: audit.id,
          title: audit.title,
          description: audit.description,
          savings: audit.details.overallSavingsMs ? `${audit.details.overallSavingsMs} ms` : 'N/A'
        });
      } else if (audit.score !== 1 && audit.score !== null && !audit.details?.type) {
        // Collect some basic diagnostics for non-perfect scores that aren't opportunities
        if (audit.id !== 'diagnostics' && audit.id !== 'metrics') {
          diagnostics.push({
            id: audit.id,
            title: audit.title,
            description: audit.description,
            displayValue: audit.displayValue || ''
          });
        }
      }
    });
  }

  return {
    url,
    scores,
    coreWebVitals,
    opportunities,
    diagnostics
  };
}

async function analyze(req, res) {
  try {
    const { url } = req.body;

    if (!url || typeof url !== 'string' || !url.startsWith('http')) {
      return res.status(400).json({ error: 'Valid website URL is required (must include http/https)' });
    }

    const rawData = await analyzeUrl(url);
    const dto = mapGoogleResponseToDto(url, rawData);

    return res.json(dto);
  } catch (error) {
    console.error('PageSpeed Analysis Error:', error);
    return res.status(500).json({ error: 'Failed to analyze website performance. ' + error.message });
  }
}

module.exports = {
  analyze
};
