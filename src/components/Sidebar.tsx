import React from 'react';
import { Wand2 } from 'lucide-react';
import ThemeToggleButton from './ThemeToggleButton';

const Sidebar: React.FC = () => {
    return (
        <aside className="flex flex-row md:flex-col items-center justify-between md:justify-start px-4 md:px-0 py-3 md:py-6 gap-2 w-full md:w-16 shrink-0 h-16 md:h-full border-b md:border-b-0 md:border-r border-gray-200 bg-white/50 dark:border-white/5 dark:bg-black/50 backdrop-blur-xl transition-colors duration-300 z-50">
            {/* Logo */}
            <div className="flex items-center justify-center w-10 h-10 md:mb-6 rounded-xl bg-gradient-to-br from-[#00f2ff] to-[#0080ff] shadow-[0_0_20px_rgba(0,242,255,0.4)]">
                <Wand2 size={18} color="#0a0a0a" strokeWidth={2.5} />
            </div>

            <div className="md:mt-auto md:mb-4">
                <ThemeToggleButton />
            </div>
        </aside>
    );
};

export default Sidebar;
