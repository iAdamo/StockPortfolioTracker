import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Stock } from "../types";
import { useTheme } from "../hooks/useTheme";
import { usePortfolioStore } from "../store/useStore";

interface StockCardProps {
  stock: Stock & { quote?: any };
}

export const StockCard: React.FC<StockCardProps> = ({
  stock,
}: {
  stock: Stock;
}) => {
  const { colors } = useTheme();
  const { removeStock, updateStockQuantity, quotes } = usePortfolioStore();

  // Prefer live quote from store when available
  const liveQuote = quotes[stock.symbol];
  const displayPrice = liveQuote?.currentPrice ?? stock.price ?? 0;
  const displayChangePercent =
    liveQuote?.changePercent ?? stock.changePercent ?? 0;
  const currentValue = displayPrice * stock.quantity;
  const isPositive = (displayChangePercent || 0) > 0;

  return (
    <View style={[styles.card, { backgroundColor: colors.card }]}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.symbol, { color: colors.text }]}>
            {stock.symbol}
          </Text>
          <Text style={[styles.name, { color: colors.textSecondary }]}>
            {stock.symbol || "Loading..."}
          </Text>
        </View>
        <TouchableOpacity onPress={() => removeStock(stock.symbol)}>
          <Text style={[styles.remove, { color: colors.danger }]}>×</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.details}>
        <View style={styles.quantitySection}>
          <Text style={[styles.label, { color: colors.textSecondary }]}>
            Quantity
          </Text>
          <View style={styles.quantityControls}>
            <TouchableOpacity
              onPress={() =>
                updateStockQuantity(
                  stock.symbol,
                  Math.max(0, stock.quantity - 1)
                )
              }
              style={[
                styles.quantityButton,
                { backgroundColor: colors.border },
              ]}
            >
              <Text style={[styles.quantityButtonText, { color: colors.text }]}>
                -
              </Text>
            </TouchableOpacity>
            <Text style={[styles.quantity, { color: colors.text }]}>
              {stock.quantity}
            </Text>
            <TouchableOpacity
              onPress={() =>
                updateStockQuantity(stock.symbol, stock.quantity + 1)
              }
              style={[
                styles.quantityButton,
                { backgroundColor: colors.border },
              ]}
            >
              <Text style={[styles.quantityButtonText, { color: colors.text }]}>
                +
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.priceSection}>
          <Text style={[styles.label, { color: colors.textSecondary }]}>
            Current Price
          </Text>
          <Text style={[styles.price, { color: colors.text }]}>
            ${stock.price?.toFixed(2) || "--"}
          </Text>
          {stock && (
            <Text
              style={[
                styles.change,
                { color: isPositive ? colors.success : colors.danger },
              ]}
            >
              {isPositive ? "+" : ""}
              {stock.changePercent?.toFixed(2)}%
            </Text>
          )}
        </View>

        <View style={styles.valueSection}>
          <Text style={[styles.label, { color: colors.textSecondary }]}>
            Value
          </Text>
          <Text style={[styles.value, { color: colors.text }]}>
            ${currentValue.toFixed(2)}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 12,
    marginVertical: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  symbol: {
    fontSize: 18,
    fontWeight: "bold",
  },
  name: {
    fontSize: 14,
    marginTop: 2,
  },
  remove: {
    fontSize: 24,
    fontWeight: "bold",
    paddingHorizontal: 8,
  },
  details: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  quantitySection: {
    flex: 1,
  },
  priceSection: {
    flex: 1,
    alignItems: "center",
  },
  valueSection: {
    flex: 1,
    alignItems: "flex-end",
  },
  label: {
    fontSize: 12,
    marginBottom: 4,
  },
  quantityControls: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  quantityButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  quantityButtonText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  quantity: {
    marginHorizontal: 12,
    fontSize: 16,
    fontWeight: "600",
  },
  price: {
    fontSize: 16,
    fontWeight: "600",
  },
  change: {
    fontSize: 12,
    marginTop: 2,
  },
  value: {
    fontSize: 16,
    fontWeight: "600",
  },
});
