import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { PortfolioState, Stock, StockQuote } from "../types";
import { stockApi } from "../services/stockApi";

export const usePortfolioStore = create<PortfolioState>()(
  persist(
    (set, get) => ({
      stocks: [],
      quotes: {},
      addStock: async (symbol: string, quantity: number) => {
        const { stocks } = get();
        const upperSymbol = symbol.toUpperCase();

        // Fetch quote for the new stock
        const { fetchQuotes } = get();
        await fetchQuotes(upperSymbol);

        const existing = stocks.find((s) => s.symbol === upperSymbol);
        const price = get().quotes[upperSymbol]?.currentPrice || 0;
        const value = price * quantity;
        const changePercent = get().quotes[upperSymbol]?.changePercent || 0;
        if (existing) {
          set({
            stocks: stocks.map((s) =>
              s.symbol === upperSymbol
                ? {
                    ...s,
                    quantity: s.quantity + quantity,
                    price,
                    value: s.value + value,
                  }
                : s
            ),
          });
        } else {
          set({
            stocks: [
              ...stocks,
              { symbol: upperSymbol, quantity, price, value, changePercent },
            ],
          });
        }
      },
      removeStock: (symbol: string) => {
        const { stocks, quotes } = get();
        set({
          stocks: stocks.filter((s) => s.symbol !== symbol),
          quotes: Object.fromEntries(
            Object.entries(quotes).filter(([key]) => key !== symbol)
          ),
        });
      },
      updateStockQuantity: (symbol: string, quantity: number) => {
        const { stocks } = get();
        set({
          stocks: stocks.map((s) =>
            s.symbol === symbol ? { ...s, quantity } : s
          ),
        });
      },
      setQuotes: (quotes: { [symbol: string]: StockQuote }) => {
        set({ quotes });
      },
      fetchQuotes: async (symbol: string) => {
        try {
          if (!symbol) return;
          const result = await stockApi.getStockQuote(symbol);

          set((state) => ({
            quotes: {
              ...state.quotes,
              [result.symbol]: result,
            },
          }));
          console.log({ quotes: get().quotes });
        } catch (error) {
          console.error("Failed to fetch quotes:", error);
        }
      },
      clearPortfolio: () => set({ stocks: [], quotes: {} }),
    }),
    {
      name: "portfolio-storage",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ stocks: state.stocks, quotes: state.quotes }),
    }
  )
);

export const useThemeStore = create<{
  isDark: boolean;
  toggleTheme: () => void;
}>()(
  persist(
    (set) => ({
      isDark: false,
      toggleTheme: () => set((state) => ({ isDark: !state.isDark })),
    }),
    {
      name: "theme-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
