import { Sun, Moon } from "lucide-react";

import { useTheme } from "../../context/ThemeContext";

import "./ThemeToggle.css";


const ThemeToggle = () => {

  const { theme, toggleTheme } = useTheme();


  return (

    <button

      type="button"

      className="theme-toggle"

      onClick={toggleTheme}

      aria-label={
        theme === "dark"
          ? "Switch to light mode"
          : "Switch to dark mode"
      }

    >

      {theme === "dark" ? (

        <Sun size={20} />

      ) : (

        <Moon size={20} />

      )}

    </button>

  );

};


export default ThemeToggle;