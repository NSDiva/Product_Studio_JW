import React, { useState, useRef, type KeyboardEvent } from 'react';
import { X, Plus } from 'lucide-react';

interface KeywordInputProps {
    keywords: string[];
    onChange: (keywords: string[]) => void;
}

const KeywordInput: React.FC<KeywordInputProps> = ({ keywords, onChange }) => {
    const [inputValue, setInputValue] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);

    const addKeyword = () => {
        const trimmed = inputValue.trim().toLowerCase();
        if (trimmed && !keywords.includes(trimmed)) {
            onChange([...keywords, trimmed]);
        }
        setInputValue('');
    };

    const removeKeyword = (kw: string) => {
        onChange(keywords.filter((k) => k !== kw));
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault();
            addKeyword();
        } else if (e.key === 'Backspace' && inputValue === '' && keywords.length > 0) {
            onChange(keywords.slice(0, -1));
        }
    };

    return (
        <div
            className="w-full rounded-xl p-3 flex flex-wrap gap-2 min-h-[44px] cursor-text transition-all duration-200 bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/10"
            onClick={() => inputRef.current?.focus()}>
            {keywords.map((kw) => (
                <span
                    key={kw}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-all duration-150 group bg-cyan-100 dark:bg-[rgba(0,242,255,0.1)] text-cyan-800 dark:text-[#00f2ff] border border-cyan-200 dark:border-[rgba(0,242,255,0.2)]"
                >
                    {kw}
                    <button
                        onClick={(e) => { e.stopPropagation(); removeKeyword(kw); }}
                        className="ml-0.5 rounded-full p-1 transition-colors text-cyan-600 dark:text-[rgba(0,242,255,0.6)] hover:bg-cyan-200 dark:hover:bg-[rgba(0,242,255,0.15)]"
                    >
                        <X size={12} />
                    </button>
                </span>
            ))}
            <div className="flex items-center flex-1 min-w-[120px]">
                <input
                    ref={inputRef}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={keywords.length === 0 ? 'Add keywords, press Enter...' : ''}
                    className="flex-1 bg-transparent text-sm text-gray-900 dark:text-gray-300 placeholder-gray-400 dark:placeholder-gray-600 min-w-0"
                    style={{ outline: 'none', boxShadow: 'none' }}
                />
                {inputValue.trim() && (
                    <button
                        onClick={addKeyword}
                        className="ml-1 p-2 rounded-lg transition-all duration-200 bg-cyan-100 dark:bg-[rgba(0,242,255,0.15)] text-cyan-600 dark:text-[#00f2ff] border border-cyan-200 dark:border-[rgba(0,242,255,0.2)] hover:bg-cyan-200 dark:hover:bg-[rgba(0,242,255,0.25)]"
                    >
                        <Plus size={12} />
                    </button>
                )}
            </div>
        </div>
    );
};

export default KeywordInput;
