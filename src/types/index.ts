export interface Stock {
  symbol: string;
  quantity: number;
  price: number;
  value: number;
  changePercent?: number; // Optional, can be added later
}

export interface StockQuote {
  symbol: string;
  currentPrice: number;
  change: number;
  changePercent: number;
  name: string;
}

export interface PortfolioState {
  stocks: Stock[];
  quotes: { [symbol: string]: StockQuote };
  addStock: (symbol: string, quantity: number) => void;
  removeStock: (symbol: string) => void;
  updateStockQuantity: (symbol: string, quantity: number) => void;
  setQuotes: (quotes: { [symbol: string]: StockQuote }) => void;
  fetchQuotes: (symbols: string) => Promise<void>;
  clearPortfolio: () => void;
}

export interface Theme {
  background: string;
  cardBackground: string;
  text: string;
  borderColor: string;
  placeholderTextColor: string;
}
