/**
 * reconService.js
 * Handles subdomain discovery via Certificate Transparency (crt.sh).
 */

async function getSubdomains(url) {
  try {
    // Extract domain from URL
    let domain = url;
    if (domain.startsWith('http://') || domain.startsWith('https://')) {
      domain = new URL(domain).hostname;
    }
    
    // Strip www. if present to get apex domain
    domain = domain.replace(/^www\./, '');

    const endpoint = `https://crt.sh/?q=${domain}&output=json`;
    
    // Fetch from crt.sh
    const response = await fetch(endpoint, {
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'CyberShield-Recon-Agent/1.0'
      }
    });

    if (!response.ok) {
      throw new Error(`crt.sh API returned ${response.status}`);
    }

    const data = await response.json();
    
    // Extract and normalize name_value, handle multiple domains in single cert
    const subdomains = new Set();
    
    data.forEach(cert => {
      if (cert.name_value) {
        // crt.sh often returns multiple domains separated by newlines
        const domains = cert.name_value.split('\n');
        domains.forEach(d => {
          let cleanDomain = d.trim().toLowerCase();
          // Remove wildcard prefixes
          if (cleanDomain.startsWith('*.')) {
            cleanDomain = cleanDomain.substring(2);
          }
          // Only add if it belongs to the target domain
          if (cleanDomain.endsWith(domain)) {
            subdomains.add(cleanDomain);
          }
        });
      }
    });

    return Array.from(subdomains).sort();
  } catch (error) {
    console.error('Recon Service Error:', error);
    throw error;
  }
}

module.exports = {
  getSubdomains
};
