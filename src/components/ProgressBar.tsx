import React from 'react';

interface ProgressBarProps {
    current: number;
    max: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ current, max }) => {
    const pct = Math.min((current / max) * 100, 100);
    const over = current > max;

    let barColor: string;
    let glowColor: string;

    if (over || pct > 90) {
        barColor = '#ef4444';
        glowColor = 'rgba(239, 68, 68, 0.4)';
    } else if (pct > 60) {
        barColor = '#f59e0b';
        glowColor = 'rgba(245, 158, 11, 0.3)';
    } else {
        barColor = '#6b7280';
        glowColor = 'rgba(107, 114, 128, 0.2)';
    }

    return (
        <div className="relative w-full h-1 rounded-full overflow-hidden bg-gray-200 dark:bg-white/[0.08] transition-colors duration-300">
            <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                    width: `${Math.min(pct, 100)}%`,
                    background: barColor,
                    boxShadow: `0 0 6px ${glowColor}`,
                }}
            />
        </div>
    );
};

export default ProgressBar;
