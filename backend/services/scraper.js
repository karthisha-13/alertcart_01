const axios = require('axios');
const cheerio = require('cheerio');

// Common browser headers to avoid bot detection
const HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 ' +
    '(KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  'Accept-Language': 'en-US,en;q=0.9',
  Accept:
    'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
  'Accept-Encoding': 'gzip, deflate, br',
  Connection: 'keep-alive',
  'Upgrade-Insecure-Requests': '1',
  'Cache-Control': 'max-age=0',
};

/**
 * Scrape Amazon product price
 */
const scrapeAmazon = async (url) => {
  try {
    const { data } = await axios.get(url, { headers: HEADERS, timeout: 15000 });
    const $ = cheerio.load(data);

    // Product name
    const name =
      $('#productTitle').text().trim() ||
      $('h1.a-size-large').text().trim() ||
      'Amazon Product';

    // Price selectors (Amazon uses different selectors depending on the page)
    let priceText =
      $('.a-price .a-offscreen').first().text().trim() ||
      $('#priceblock_ourprice').text().trim() ||
      $('#priceblock_dealprice').text().trim() ||
      $('.a-price-whole').first().text().trim() ||
      $('#price_inside_buybox').text().trim() ||
      '';

    // Clean price string: remove ₹, commas, spaces
    const price = parseFloat(priceText.replace(/[₹,\s]/g, ''));

    if (isNaN(price)) {
      throw new Error('Could not extract Amazon price. Page structure may have changed.');
    }

    return { name, price };
  } catch (err) {
    console.error(`[Scraper] Amazon error for ${url}:`, err.message);
    throw new Error(`Amazon scrape failed: ${err.message}`);
  }
};

/**
 * Scrape Flipkart product price
 */
const scrapeFlipkart = async (url) => {
  try {
    const { data } = await axios.get(url, { headers: HEADERS, timeout: 15000 });
    const $ = cheerio.load(data);

    // Product name
    const name =
      $('span.B_NuCI').text().trim() ||
      $('h1._9E25nV').text().trim() ||
      $('h1').first().text().trim() ||
      'Flipkart Product';

    // Price selectors
    let priceText =
      $('div._30jeq3._16Jk6d').text().trim() ||
      $('div._30jeq3').text().trim() ||
      $('._1vC4OE._3qQ9m1').text().trim() ||
      '';

    // Clean price
    const price = parseFloat(priceText.replace(/[₹,\s]/g, ''));

    if (isNaN(price)) {
      throw new Error('Could not extract Flipkart price. Page structure may have changed.');
    }

    return { name, price };
  } catch (err) {
    console.error(`[Scraper] Flipkart error for ${url}:`, err.message);
    throw new Error(`Flipkart scrape failed: ${err.message}`);
  }
};

/**
 * Main scraper dispatcher
 */
const scrapePrice = async (url) => {
  const lowerUrl = url.toLowerCase();
  if (lowerUrl.includes('amazon')) {
    return await scrapeAmazon(url);
  } else if (lowerUrl.includes('flipkart')) {
    return await scrapeFlipkart(url);
  } else {
    throw new Error('Unsupported platform. Only Amazon and Flipkart are supported.');
  }
};

module.exports = { scrapePrice };
