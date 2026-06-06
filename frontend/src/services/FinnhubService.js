import axios from 'axios';

const API_KEY = 'd8g1579r01qmctb47l50d8g1579r01qmctb47l5g';
const BASE_URL = 'https://finnhub.io/api/v1';

class FinnhubService {
  /**
   * Fetches the current quote for a given stock symbol.
   * @param {string} symbol - The stock symbol (e.g., 'AMZN').
   * @returns {Promise<Object>} Quote data including current price, change, and percent change.
   */
  async getQuote(symbol) {
    try {
      const response = await axios.get(`${BASE_URL}/quote`, {
        params: {
          symbol: symbol,
          token: API_KEY,
        },
      });
      return response.data;
    } catch (error) {
      console.error(`Error fetching quote for ${symbol}:`, error);
      throw error;
    }
  }

  /**
   * Fetches historical candle data for a stock symbol.
   * @param {string} symbol - The stock symbol (e.g., 'AMZN').
   * @param {string} resolution - The resolution (e.g., '1', '5', '15', '30', '60', 'D', 'W', 'M').
   * @param {number} from - Unix timestamp for the start of the period.
   * @param {number} to - Unix timestamp for the end of the period.
   * @returns {Promise<Object>} Candle data including open, high, low, close prices.
   */
  async getCandles(symbol, resolution, from, to) {
    try {
      const response = await axios.get(`${BASE_URL}/stock/candle`, {
        params: {
          symbol: symbol,
          resolution: resolution,
          from: from,
          to: to,
          token: API_KEY,
        },
      });
      return response.data;
    } catch (error) {
      console.error(`Error fetching candles for ${symbol}:`, error);
      throw error;
    }
  }

  /**
   * Helper to get a company logo based on the symbol.
   * Since Finnhub doesn't provide logos, we use Clearbit.
   * @param {string} symbol - The stock symbol (e.g., 'AMZN').
   * @returns {string} URL to the company logo.
   */
  getCompanyLogo(symbol) {
    // Map common symbols to domains for Clearbit
    const domainMap = {
      'AMZN': 'amazon.com',
      'AAPL': 'apple.com',
      'MSFT': 'microsoft.com',
      'GOOGL': 'google.com',
      'TSLA': 'tesla.com',
      'NVDA': 'nvidia.com',
    };
    const domain = domainMap[symbol] || `${symbol.toLowerCase()}.com`;
    return `https://logo.clearbit.com/${domain}`;
  }
}

export default new FinnhubService();
