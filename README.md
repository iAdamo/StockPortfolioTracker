# Stock Portfolio Tracker

A small React Native + Expo app (TypeScript) to track stocks, show current prices, and compute total portfolio value.

Features

- Add stocks to your portfolio by symbol and quantity
- Fetch current quotes from Financial Modeling Prep (or mock fallback)
- Show per-stock price and value, plus total portfolio value
- Search/filter stocks
- Persist portfolio using Zustand (with AsyncStorage)
- Light/Dark theme support via a simple ThemeContext

Quick start

1. Install dependencies:

```powershell
npm install
```

2. Start Expo:

```powershell
npx expo start
```

API

- This project uses Financial Modeling Prep (FMP) by default. Obtain a free API key and set it in `src/services/stockApi.ts` (API_KEY constant).

Design notes

- Zustand is used for global state and persistence (simpler than Redux, works well in RN)
- Services folder contains API adapters; `fetchStockQuotes` handles network calls and errors
- Components are small and reusable: `StockList`, `StockItem`, `AddStockForm`, `SearchBar`, `Button`

Testing

- Basic Jest test is provided for the store (see `__tests__/store/useStore.test.ts`)

Development notes

- If you prefer not to use `styled-components`, the app uses a ThemeContext and StyleSheet for RN components.
- Replace the mocked `fetchStocks` with real persistence or backend as needed.
