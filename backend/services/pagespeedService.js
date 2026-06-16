/**
 * pagespeedService.js
 * Handles communication with the Google PageSpeed Insights API.
 */

async function analyzeUrl(url) {
  const apiKey = process.env.GOOGLE_PAGESPEED_API_KEY;
  if (!apiKey) {
    throw new Error('GOOGLE_PAGESPEED_API_KEY is not configured in environment variables.');
  }

  const endpoint = new URL('https://www.googleapis.com/pagespeedonline/v5/runPagespeed');
  endpoint.searchParams.append('url', url);
  endpoint.searchParams.append('strategy', 'mobile');
  endpoint.searchParams.append('category', 'performance');
  endpoint.searchParams.append('category', 'seo');
  endpoint.searchParams.append('category', 'accessibility');
  endpoint.searchParams.append('category', 'best-practices');
  endpoint.searchParams.append('key', apiKey);

  const response = await fetch(endpoint.toString());
  
  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(`Google PageSpeed API Error: ${response.status} ${response.statusText}`, { cause: errorData });
  }

  return response.json();
}

module.exports = {
  analyzeUrl
};
