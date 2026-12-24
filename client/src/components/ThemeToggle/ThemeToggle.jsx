import { Moon, Sun } from "lucide-react";

import { useTheme } from "../../context/ThemeContext";

import "./ThemeToggle.css";

const ThemeToggle = () => {

  const { theme, toggleTheme } = useTheme();

  const isDark = theme === "dark";

  return (

    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={
        isDark
          ? "Switch to light mode"
          : "Switch to dark mode"
      }
      title={
        isDark ? "Light mode" : "Dark mode"
      }
    >

      {isDark ? (
        <Sun size={22} strokeWidth={1.8} />
      ) : (
        <Moon size={22} strokeWidth={1.8} />
      )}

    </button>

  );
};

export default ThemeToggle;