import { useState, useEffect } from 'react';

export default function Header() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Initialize theme
    const storedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (storedTheme === 'dark' || (!storedTheme && prefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);
    
    if (newIsDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg shadow-lg z-40 transition-colors duration-300">
      <div className="flex items-center justify-between p-4">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          DevReview
        </h1>
        <div className="flex items-center space-x-4">
          <div className="theme-toggle-container relative w-14 h-14 flex items-center justify-center">
            <button
              id="themeToggle"
              aria-label="Toggle Theme"
              className="btn-3d w-12 h-12 flex items-center justify-center"
              onClick={toggleTheme}
            >
              <div className="theme-toggle-inner absolute inset-0 rounded-full flex items-center justify-center overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br from-yellow-300 to-orange-400 dark:from-blue-400 dark:to-purple-500 transition-opacity duration-500 ${isDark ? 'opacity-0' : 'opacity-100'}`}></div>
                <i className={`fas fa-sun text-yellow-300 text-xl absolute transition-all duration-500 ${isDark ? 'scale-0' : 'scale-100'}`}></i>
                <i className={`fas fa-moon text-blue-200 text-xl absolute transition-all duration-500 ${isDark ? 'scale-100' : 'scale-0'}`}></i>
              </div>
            </button>
            <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 opacity-20 dark:opacity-30 animate-spin-slow"></div>
          </div>
        </div>
      </div>
    </header>
  );
}
