import React, { useState, useRef, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  Alert,
  ActivityIndicator,
  ViewToken,
} from "react-native";
import { usePortfolioStore } from "../store/useStore";
import { useTheme } from "../hooks/useTheme";
import { StockCard } from "../components/StockCard";
import { Button } from "../components/Button";
import { SearchBar } from "../components/SearchBar";
import { ThemeToggle } from "../components/ThemeToggle";
import { stockApi } from "../services/stockApi";

export const PortfolioScreen: React.FC = () => {
  const { colors } = useTheme();
  const { stocks, quotes, addStock, fetchQuotes } = usePortfolioStore();

  const [symbol, setSymbol] = useState("");
  const [quantity, setQuantity] = useState("");
  const [addingStock, setAddingStock] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [error, setError] = useState<string | null>(null);

  const filteredStocks = stocks.filter((stock) =>
    stock.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalValue = stocks.reduce((total, s) => {
    const price = quotes[s.symbol]?.currentPrice ?? s.price ?? 0;
    return total + price * s.quantity;
  }, 0);

  const [refreshing, setRefreshing] = useState(false);
  const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      for (const s of filteredStocks) {
        await fetchQuotes(s.symbol);
        await delay(300);
      }
    } catch (err) {
      console.error("Refresh failed:", err);
    } finally {
      setRefreshing(false);
    }
  }, [filteredStocks, fetchQuotes]);

  const handleAddStock = async () => {
    if (!symbol.trim() || !quantity.trim()) {
      setError("Please enter both symbol and quantity");
      return;
    }

    const qty = parseInt(quantity, 10);
    if (isNaN(qty) || qty <= 0) {
      setError( "Please enter a valid quantity");
      return;
    }

    setAddingStock(true);
    try {
      const isValid = await stockApi.validateSymbol(symbol);
      if (!isValid) {
       setError("Invalid stock symbol");
        return;
      }
      addStock(symbol, qty);
      setSymbol("");
      setQuantity("");
    } catch (err) {
      setError("Failed to add stock. Please try again.");
    } finally {
      setAddingStock(false);
      setError(null);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          Portfolio Tracker
        </Text>
        <ThemeToggle />
      </View>

      <View style={styles.totalValue}>
        <Text style={[styles.totalLabel, { color: colors.textSecondary }]}>
          Total Portfolio Value
        </Text>
        <Text style={[styles.totalAmount, { color: colors.text }]}>
          ${totalValue.toFixed(2)}
        </Text>
      </View>

      <View style={styles.addStockForm}>
        <TextInput
          style={[
            styles.input,
            { backgroundColor: colors.card, color: colors.text },
          ]}
          placeholder="Stock Symbol (e.g., AAPL)"
          placeholderTextColor={colors.textSecondary}
          value={symbol}
          onChangeText={setSymbol}
          autoCapitalize="characters"
        />
        <TextInput
          style={[
            styles.input,
            { backgroundColor: colors.card, color: colors.text },
          ]}
          placeholder="Quantity"
          placeholderTextColor={colors.textSecondary}
          value={quantity}
          onChangeText={setQuantity}
          keyboardType="numeric"
        />
        <Button
          title="Add Stock"
          onPress={handleAddStock}
          loading={addingStock}
          disabled={addingStock}
        />
      </View>

      {/* errors are surfaced from store or fetch logic; no top-level error state here */}
      {error && (
        <View style={[styles.error, { backgroundColor: colors.danger + "20" }]}>
          <Text style={[styles.errorText, { color: colors.danger }]}>{error}</Text>
        </View>
      )}

      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder="Search stocks in portfolio..."
      />

      <View style={styles.stocksList}>
        {stocks.length === 0 ? (
          <View style={{ padding: 16 }}>
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              No stocks in portfolio
            </Text>
          </View>
        ) : filteredStocks.length === 0 ? (
          <View style={{ padding: 16 }}>
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              No stocks match your search
            </Text>
          </View>
        ) : (
          <FlatList
            data={filteredStocks}
            keyExtractor={(item) => item.symbol}
            renderItem={({ item }) => <StockCard stock={item} />}
            refreshing={refreshing}
            onRefresh={onRefresh}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingTop: 64,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  totalValue: {
    alignItems: "center",
    marginBottom: 20,
    padding: 20,
    borderRadius: 12,
  },
  totalLabel: {
    fontSize: 16,
    marginBottom: 8,
  },
  totalAmount: {
    fontSize: 32,
    fontWeight: "bold",
  },
  addStockForm: {
    marginBottom: 16,
  },
  input: {
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    fontSize: 16,
  },
  error: {
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    alignItems: "center",
  },
  errorText: {
    fontSize: 14,
  },
  stocksList: {
    flex: 1,
  },
  emptyText: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
  },
});
