// Mock financial data for demo purposes
export const mockFinanceData = {
  stockQuote: {
    symbol: 'AAPL',
    price: 175.43,
    change: 2.15,
    changePercent: 1.24,
    volume: 52847392,
    high: 176.82,
    low: 173.25,
    open: 174.50,
    previousClose: 173.28
  },

  stockHistory: Array.from({ length: 30 }, (_, i) => {
    const basePrice = 170;
    const date = new Date();
    date.setDate(date.getDate() - (29 - i));
    
    return {
      date: date.toISOString().split('T')[0],
      open: basePrice + Math.random() * 10 - 5,
      high: basePrice + Math.random() * 15,
      low: basePrice - Math.random() * 10,
      close: basePrice + Math.random() * 10 - 5,
      volume: Math.floor(Math.random() * 100000000) + 50000000
    };
  }),

  topGainers: [
    { ticker: 'NVDA', name: 'NVIDIA Corp', price: 432.89, changeAmount: 15.67, changePercentage: 3.75, volume: 45382947 },
    { ticker: 'TSLA', name: 'Tesla Inc', price: 248.56, changeAmount: 8.92, changePercentage: 3.72, volume: 89472638 },
    { ticker: 'AMD', name: 'Advanced Micro Devices', price: 142.78, changeAmount: 4.23, changePercentage: 3.05, volume: 34829573 },
    { ticker: 'AAPL', name: 'Apple Inc', price: 175.43, changeAmount: 2.15, changePercentage: 1.24, volume: 52847392 },
    { ticker: 'MSFT', name: 'Microsoft Corp', price: 348.92, changeAmount: 3.87, changePercentage: 1.12, volume: 28394756 }
  ],

  companyMetrics: {
    symbol: 'AAPL',
    name: 'Apple Inc',
    marketCap: '2.75T',
    peRatio: 28.5,
    eps: 6.15,
    dividend: 0.96,
    dividendYield: 0.55,
    revenue: '394.3B',
    netIncome: '97.0B',
    totalAssets: '352.8B'
  },

  technicalIndicators: {
    rsi: 65.4,
    macd: 2.34,
    sma20: 172.45,
    sma50: 168.92,
    bollinger: {
      upper: 178.45,
      middle: 172.45,
      lower: 166.45
    }
  },

  portfolio: {
    totalValue: 125847.92,
    dayChange: 1847.23,
    dayChangePercent: 1.49,
    holdings: [
      { symbol: 'AAPL', shares: 100, value: 17543, allocation: 13.9 },
      { symbol: 'MSFT', shares: 50, value: 17446, allocation: 13.9 },
      { symbol: 'GOOGL', shares: 10, value: 14250, allocation: 11.3 },
      { symbol: 'AMZN', shares: 15, value: 23175, allocation: 18.4 },
      { symbol: 'TSLA', shares: 25, value: 6214, allocation: 4.9 }
    ]
  },

  marketOverview: [
    { index: 'S&P 500', value: 4387.16, change: 15.23, changePercent: 0.35 },
    { index: 'NASDAQ', value: 13567.98, change: -23.45, changePercent: -0.17 },
    { index: 'DOW', value: 34589.77, change: 89.34, changePercent: 0.26 },
    { index: 'VIX', value: 18.45, change: -0.87, changePercent: -4.51 }
  ]
};

export const getRandomStockData = (symbol: string) => ({
  symbol,
  price: 100 + Math.random() * 200,
  change: (Math.random() - 0.5) * 10,
  changePercent: (Math.random() - 0.5) * 5,
  volume: Math.floor(Math.random() * 100000000) + 10000000,
  high: 100 + Math.random() * 220,
  low: 80 + Math.random() * 180,
});

export const generateTimeSeriesData = (days: number = 30, basePrice: number = 150) => {
  return Array.from({ length: days }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (days - 1 - i));
    const variation = (Math.random() - 0.5) * 20;
    
    return {
      date: date.toISOString().split('T')[0],
      close: basePrice + variation,
      open: basePrice + variation + (Math.random() - 0.5) * 5,
      high: basePrice + variation + Math.random() * 10,
      low: basePrice + variation - Math.random() * 10,
      volume: Math.floor(Math.random() * 50000000) + 20000000
    };
  });
};
