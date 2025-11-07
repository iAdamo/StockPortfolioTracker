import axios from "axios";
import { StockQuote } from "../types";

const API_KEY = "demo"; // Replace with your API key
const BASE_URL = "https://www.alphavantage.co/query?function=GLOBAL_QUOTE";

export const stockApi = {
  async getStockQuote(symbol: string): Promise<StockQuote> {
    try {
      const response = await axios.get(
        `${BASE_URL}&symbol=${symbol}&apikey=${API_KEY}`
      );
      const data = response.data["Global Quote"];

      if (!data) {
        throw new Error("Stock not found");
      }
      console.log("Fetched stock data:", data);

      const symbolFromData =
        (data && (data["01. symbol"] || data["symbol"])) || null;
      const rawPrice =
        (data && (data["05. price"] ?? data["05.price"] ?? data.price)) ?? null;
      const rawChange =
        (data && (data["09. change"] ?? data["09.change"] ?? data.change)) ??
        null;
      const rawChangePercent =
        (data &&
          (data["10. change percent"] ??
            data["10.change percent"] ??
            data["10. change_percent"] ??
            data.changesPercentage ??
            data["change percent"])) ??
        null;

      const parseNumber = (v: any): number => {
        if (v == null) return 0;
        if (typeof v === "number") return v;
        if (typeof v === "string") {
          // strip commas and percent signs
          const cleaned = v.replace(/[,%\s]/g, "");
          const n = Number(cleaned);
          return Number.isFinite(n) ? n : 0;
        }
        return 0;
      };

      const currentPrice = parseNumber(rawPrice);
      const change = parseNumber(rawChange);

      // change percent may come like "1.8418%" or "1.8418"
      const changePercent = parseNumber(rawChangePercent);

      return {
        symbol: (symbolFromData || symbol || "").toUpperCase(),
        currentPrice,
        change,
        changePercent,
        name: symbolFromData || data.name || "",
      };
    } catch (error) {
      console.error("Error fetching stock quote:", error);
      throw new Error("Failed to fetch stock data");
    }
  },

  async validateSymbol(symbol: string): Promise<boolean> {
    try {
      await this.getStockQuote(symbol);
      return true;
    } catch {
      return false;
    }
  },
};
