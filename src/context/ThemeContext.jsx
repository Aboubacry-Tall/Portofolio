import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(() => {
    // Check localStorage first, then system preference
    const saved = localStorage.getItem('theme');
    if (saved) {
      return saved === 'night';
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  useEffect(() => {
    // Update localStorage
    localStorage.setItem('theme', darkMode ? 'night' : 'morning');
    
    // Update document class and body class
    if (darkMode) {
      document.documentElement.classList.add('night-mode');
      document.documentElement.classList.remove('morning-mode');
      document.body.classList.add('night-mode');
      document.body.classList.remove('morning-mode');
    } else {
      document.documentElement.classList.add('morning-mode');
      document.documentElement.classList.remove('night-mode');
      document.body.classList.add('morning-mode');
      document.body.classList.remove('night-mode');
    }
  }, [darkMode]);

  const value = {
    darkMode,
    toggleTheme,
    theme: darkMode ? 'night' : 'morning',
    isNight: darkMode,
    isMorning: !darkMode
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};
