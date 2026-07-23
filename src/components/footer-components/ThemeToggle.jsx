import React from 'react';
import { Monitor, Sun, MoonStar } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext'; // Context import karein

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme(); // Context use kiya

  const options = [
    { id: 'system', icon: Monitor },
    { id: 'light', icon: Sun },
    { id: 'dark', icon: MoonStar },
  ];

  return (
    <div className="flex items-center justify-center p-1">
      <div className="relative flex items-center bg-bg-light p-0.5 rounded-full border-[0.5px] border-black shadow-2xl">
        {options.map((opt) => (
          <button
            key={opt.id}
            onClick={() => setTheme(opt.id)}
            className={`relative z-10 p-0.75 rounded-full transition-colors duration-300 cursor-pointer ${
              theme === opt.id ? 'text-white' : 'text-gray-800 hover:text-primary'
            }`}
          >
            {theme === opt.id && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-primary border border-white/10 rounded-full z-[-1]"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
              />
            )}
            <opt.icon size={14} strokeWidth={1.5} />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ThemeToggle;