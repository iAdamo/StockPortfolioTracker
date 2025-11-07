import { useThemeStore } from "../store/useStore";

const lightColors = {
  background: "#FFFFFF",
  card: "#F8F9FA",
  text: "#212529",
  textSecondary: "#6C757D",
  primary: "#007AFF",
  border: "#DEE2E6",
  success: "#28A745",
  danger: "#DC3545",
};

const darkColors = {
  background: "#121212",
  card: "#1E1E1E",
  text: "#FFFFFF",
  textSecondary: "#B0B0B0",
  primary: "#0A84FF",
  border: "#2C2C2C",
  success: "#32D74B",
  danger: "#FF453A",
};

export const useTheme = () => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;

  return {
    colors,
    isDark,
  };
};
