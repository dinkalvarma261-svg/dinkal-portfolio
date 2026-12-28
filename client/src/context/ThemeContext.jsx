import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";


const ThemeContext = createContext(null);


export const ThemeProvider = ({ children }) => {

  const [theme, setTheme] = useState(() => {

    if (typeof window === "undefined") {
      return "dark";
    }

    const savedTheme = localStorage.getItem("theme");

    if (
      savedTheme === "dark" ||
      savedTheme === "light"
    ) {
      return savedTheme;
    }

    return window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches
      ? "dark"
      : "light";

  });


  useEffect(() => {

    document.documentElement.setAttribute(
      "data-theme",
      theme
    );

    localStorage.setItem("theme", theme);

  }, [theme]);


  const toggleTheme = () => {

    setTheme((previousTheme) =>
      previousTheme === "dark"
        ? "light"
        : "dark"
    );

  };


  return (

    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme
      }}
    >

      {children}

    </ThemeContext.Provider>

  );

};


export const useTheme = () => {

  const context = useContext(ThemeContext);

  if (context === null) {

    throw new Error(
      "useTheme must be used inside ThemeProvider"
    );

  }

  return context;

};