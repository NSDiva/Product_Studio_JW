import React, { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';

const ThemeToggleButton: React.FC = () => {
    // Check local storage or system preference on initial load
    const [theme, setTheme] = useState<'light' | 'dark'>(() => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            return savedTheme as 'light' | 'dark';
        }
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
            return 'light';
        }
        return 'dark'; // Default to dark as per existing styles
    });

    useEffect(() => {
        const root = document.documentElement;
        if (theme === 'light') {
            root.classList.remove('dark');
            root.classList.add('light');
        } else {
            root.classList.remove('light');
            root.classList.add('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
    };

    return (
        <button
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            className={`flex items-center justify-center w-11 h-11 rounded-xl bg-transparent border-none outline-none cursor-pointer transition-all duration-300 ease-in-out hover:bg-white/10 hover:scale-105 active:scale-95 ${theme === 'light' ? 'text-amber-400' : 'text-gray-300'}`}
        >
            <div className="relative flex items-center justify-center w-full h-full">
                <Sun
                    size={20}
                    className={`absolute transition-all duration-300 ease-in-out ${theme === 'light' ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'}`}
                />
                <Moon
                    size={20}
                    className={`absolute transition-all duration-300 ease-in-out ${theme === 'dark' ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 rotate-90 scale-50'}`}
                />
            </div>
        </button>
    );
};

export default ThemeToggleButton;
