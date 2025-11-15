import axios from 'axios';

export interface PriceData {
  ltcPriceUsd: number;
  usdToInr: number;
  ltcPriceInr: number;
  totalValue: number;
}

export async function fetchLTCPrice(): Promise<PriceData> {
  try {
    // Fetch LTC price in USD and USD to INR conversion rate
    const response = await axios.get('https://api.coingecko.com/api/v3/simple/price', {
      params: {
        ids: 'litecoin',
        vs_currencies: 'usd,inr'
      }
    });

    const ltcPriceUsd = response.data.litecoin.usd;
    const ltcPriceInr = response.data.litecoin.inr;
    const usdToInr = ltcPriceInr / ltcPriceUsd;

    const totalValue = ltcPriceInr * 2000;

    return {
      ltcPriceUsd,
      usdToInr,
      ltcPriceInr,
      totalValue
    };
  } catch (error) {
    console.error('Error fetching LTC price:', error);
    throw new Error('Failed to fetch LTC price');
  }
}
