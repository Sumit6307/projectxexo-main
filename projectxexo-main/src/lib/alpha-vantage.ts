// Alpha Vantage API integration for FinBoard
import { ApiConnection } from '../types';

const ALPHA_VANTAGE_API_KEY = 'ESCN9344IAHO1CY2';
const BASE_URL = 'https://www.alphavantage.co/query';

// Pre-configured Alpha Vantage API connections
export const alphaVantageConnections: Omit<ApiConnection, 'id'>[] = [
  {
    name: 'Alpha Vantage - Stock Quote',
    url: `${BASE_URL}?function=GLOBAL_QUOTE&symbol=AAPL&apikey=${ALPHA_VANTAGE_API_KEY}`,
    method: 'GET',
    headers: {},
    fieldMapping: {
      dataPath: 'Global Quote',
      fields: {
        symbol: '01. symbol',
        price: '05. price',
        change: '09. change',
        changePercent: '10. change percent',
        volume: '06. volume',
        high: '03. high',
        low: '04. low',
        open: '02. open',
        previousClose: '08. previous close'
      }
    },
    rateLimit: {
      requests: 5,
      period: 60, // 1 minute
      lastReset: Date.now(),
      remaining: 5
    }
  },
  {
    name: 'Alpha Vantage - Daily Time Series',
    url: `${BASE_URL}?function=TIME_SERIES_DAILY&symbol=AAPL&apikey=${ALPHA_VANTAGE_API_KEY}`,
    method: 'GET',
    headers: {},
    fieldMapping: {
      dataPath: 'Time Series (Daily)',
      fields: {
        date: '@key',
        open: '1. open',
        high: '2. high',
        low: '3. low',
        close: '4. close',
        volume: '5. volume'
      }
    },
    rateLimit: {
      requests: 5,
      period: 60,
      lastReset: Date.now(),
      remaining: 5
    }
  },
  {
    name: 'Alpha Vantage - Top Gainers/Losers',
    url: `${BASE_URL}?function=TOP_GAINERS_LOSERS&apikey=${ALPHA_VANTAGE_API_KEY}`,
    method: 'GET',
    headers: {},
    fieldMapping: {
      dataPath: 'top_gainers',
      fields: {
        ticker: 'ticker',
        price: 'price',
        changeAmount: 'change_amount',
        changePercentage: 'change_percentage',
        volume: 'volume'
      }
    },
    rateLimit: {
      requests: 5,
      period: 60,
      lastReset: Date.now(),
      remaining: 5
    }
  },
  {
    name: 'Alpha Vantage - Company Overview',
    url: `${BASE_URL}?function=OVERVIEW&symbol=AAPL&apikey=${ALPHA_VANTAGE_API_KEY}`,
    method: 'GET',
    headers: {},
    fieldMapping: {
      dataPath: '.',
      fields: {
        symbol: 'Symbol',
        name: 'Name',
        description: 'Description',
        sector: 'Sector',
        industry: 'Industry',
        marketCap: 'MarketCapitalization',
        peRatio: 'PERatio',
        eps: 'EPS',
        dividend: 'DividendPerShare',
        dividendYield: 'DividendYield'
      }
    },
    rateLimit: {
      requests: 5,
      period: 60,
      lastReset: Date.now(),
      remaining: 5
    }
  },
  {
    name: 'Alpha Vantage - Technical Indicators (RSI)',
    url: `${BASE_URL}?function=RSI&symbol=AAPL&interval=daily&time_period=14&series_type=close&apikey=${ALPHA_VANTAGE_API_KEY}`,
    method: 'GET',
    headers: {},
    fieldMapping: {
      dataPath: 'Technical Analysis: RSI',
      fields: {
        date: '@key',
        rsi: 'RSI'
      }
    },
    rateLimit: {
      requests: 5,
      period: 60,
      lastReset: Date.now(),
      remaining: 5
    }
  }
];

// Helper function to create Alpha Vantage URL with custom symbol
export const createAlphaVantageUrl = (
  func: string, 
  symbol: string, 
  additionalParams: Record<string, string> = {}
): string => {
  const params = new URLSearchParams({
    function: func,
    symbol: symbol.toUpperCase(),
    apikey: ALPHA_VANTAGE_API_KEY,
    ...additionalParams
  });
  
  return `${BASE_URL}?${params.toString()}`;
};

// Popular stock symbols for quick setup
export const popularStocks = [
  { symbol: 'AAPL', name: 'Apple Inc.' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.' },
  { symbol: 'MSFT', name: 'Microsoft Corporation' },
  { symbol: 'AMZN', name: 'Amazon.com Inc.' },
  { symbol: 'TSLA', name: 'Tesla Inc.' },
  { symbol: 'META', name: 'Meta Platforms Inc.' },
  { symbol: 'NVDA', name: 'NVIDIA Corporation' },
  { symbol: 'NFLX', name: 'Netflix Inc.' },
  { symbol: 'AMD', name: 'Advanced Micro Devices' },
  { symbol: 'INTC', name: 'Intel Corporation' }
];

// Sample widget configurations for Alpha Vantage data
export const alphaVantageWidgets = [
  {
    type: 'card' as const,
    title: 'AAPL Stock Price',
    position: { x: 0, y: 0 },
    size: { width: 3, height: 2 },
    config: {
      format: 'currency' as const,
      iconName: 'dollar-sign',
      trend: true,
      valueField: 'price',
      labelField: 'symbol',
      showHeader: true,
      showBorder: true
    }
  },
  {
    type: 'chart' as const,
    title: 'AAPL Price History',
    position: { x: 3, y: 0 },
    size: { width: 6, height: 4 },
    config: {
      chartType: 'line' as const,
      xAxis: 'date',
      yAxis: 'close',
      colorScheme: ['#3b82f6'],
      showHeader: true,
      showBorder: true
    }
  },
  {
    type: 'table' as const,
    title: 'Top Gainers',
    position: { x: 9, y: 0 },
    size: { width: 3, height: 4 },
    config: {
      columns: [
        { key: 'ticker', label: 'Symbol', sortable: true },
        { key: 'price', label: 'Price', format: 'currency' as const, sortable: true },
        { key: 'changePercentage', label: 'Change %', format: 'percentage' as const, sortable: true }
      ],
      sortable: true,
      pagination: false,
      showHeader: true,
      showBorder: true
    }
  },
  {
    type: 'metric' as const,
    title: 'Key Metrics',
    position: { x: 0, y: 2 },
    size: { width: 6, height: 3 },
    config: {
      format: 'number' as const,
      showHeader: true,
      showBorder: true
    }
  },
  {
    type: 'gauge' as const,
    title: 'RSI Indicator',
    position: { x: 6, y: 4 },
    size: { width: 3, height: 3 },
    config: {
      format: 'number' as const,
      showHeader: true,
      showBorder: true
    }
  }
];

// Alpha Vantage API functions reference
export const alphaVantageApiFunctions = {
  // Core Stock APIs
  'TIME_SERIES_INTRADAY': 'Intraday time series (1min, 5min, 15min, 30min, 60min)',
  'TIME_SERIES_DAILY': 'Daily time series',
  'TIME_SERIES_DAILY_ADJUSTED': 'Daily adjusted time series',
  'TIME_SERIES_WEEKLY': 'Weekly time series',
  'TIME_SERIES_MONTHLY': 'Monthly time series',
  'GLOBAL_QUOTE': 'Real-time quote data',
  'SYMBOL_SEARCH': 'Symbol search endpoint',
  
  // Fundamental Data
  'OVERVIEW': 'Company information, financial ratios, and other key metrics',
  'EARNINGS': 'Annual and quarterly earnings data',
  'INCOME_STATEMENT': 'Annual and quarterly income statements',
  'BALANCE_SHEET': 'Annual and quarterly balance sheets',
  'CASH_FLOW': 'Annual and quarterly cash flow statements',
  
  // Technical Indicators
  'SMA': 'Simple Moving Average',
  'EMA': 'Exponential Moving Average',
  'RSI': 'Relative Strength Index',
  'MACD': 'Moving Average Convergence/Divergence',
  'STOCH': 'Stochastic Oscillator',
  'BBANDS': 'Bollinger Bands',
  
  // Market Data
  'TOP_GAINERS_LOSERS': 'Top gainers, losers, and most actively traded tickers',
  'NEWS_SENTIMENT': 'Live and historical market news sentiment',
  
  // Cryptocurrency
  'DIGITAL_CURRENCY_DAILY': 'Daily cryptocurrency time series',
  'DIGITAL_CURRENCY_WEEKLY': 'Weekly cryptocurrency time series',
  'DIGITAL_CURRENCY_MONTHLY': 'Monthly cryptocurrency time series',
  
  // Forex
  'FX_INTRADAY': 'Intraday forex time series',
  'FX_DAILY': 'Daily forex time series',
  'FX_WEEKLY': 'Weekly forex time series',
  'FX_MONTHLY': 'Monthly forex time series',
  'CURRENCY_EXCHANGE_RATE': 'Real-time exchange rate'
};
