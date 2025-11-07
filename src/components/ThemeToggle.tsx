import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { useThemeStore } from "../store/useStore";
import { useTheme } from "../hooks/useTheme";

export const ThemeToggle: React.FC = () => {
  const { toggleTheme, isDark } = useThemeStore();
  const { colors } = useTheme();

  return (
    <TouchableOpacity onPress={toggleTheme} style={styles.container}>
      <Text style={[styles.text, { color: colors.primary }]}>
        {isDark ? "☀️" : "🌙"}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 8,
  },
  text: {
    fontSize: 20,
  },
});
