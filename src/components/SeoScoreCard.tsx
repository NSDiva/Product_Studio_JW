import React from 'react';
import { TrendingUp } from 'lucide-react';

interface SeoScoreCardProps {
    score: number;
    impressions: string;
}

const SeoScoreCard: React.FC<SeoScoreCardProps> = ({ score, impressions }) => {
    const radius = 28;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;

    const scoreColor =
        score >= 75 ? '#00f2ff' : score >= 50 ? '#f59e0b' : '#ef4444';

    return (
        <div className="flex items-center gap-4">
            {/* Radial Score */}
            <div
                className="flex flex-col items-center justify-center rounded-xl p-3 min-w-[90px] bg-white/50 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.08] transition-colors duration-300">
                <svg width="72" height="72" viewBox="0 0 72 72">
                    {/* Background circle */}
                    <circle
                        cx="36" cy="36" r={radius}
                        fill="none"
                        className="stroke-gray-200 dark:stroke-white/[0.06] transition-colors duration-300"
                        strokeWidth="5"
                    />
                    {/* Progress circle */}
                    <circle
                        cx="36" cy="36" r={radius}
                        fill="none"
                        stroke={scoreColor}
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        transform="rotate(-90 36 36)"
                        style={{
                            transition: 'stroke-dashoffset 0.6s ease, stroke 0.3s ease',
                            filter: `drop-shadow(0 0 4px ${scoreColor})`,
                        }}
                    />
                    {/* Center text */}
                    <text
                        x="36" y="40"
                        textAnchor="middle"
                        fontSize="16"
                        fontWeight="700"
                        fill={scoreColor}>
                        {score}
                    </text>
                </svg>
                <p className="text-xs text-center mt-1 text-gray-500 dark:text-gray-400 transition-colors duration-300">
                    SEO Score
                </p>
            </div>

            {/* Impressions */}
            <div
                className="flex-1 flex flex-col justify-center gap-1.5 rounded-xl px-4 py-3 min-h-[90px] bg-white/50 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.08] transition-colors duration-300">
                <div className="flex items-center gap-2">
                    <TrendingUp size={14} className="text-cyan-600 dark:text-[#00f2ff]" />
                    <span className="text-xs font-medium text-gray-500 dark:text-gray-400 transition-colors duration-300">
                        Est. Monthly Impressions
                    </span>
                </div>
                <p
                    className="font-bold text-xl transition-all duration-500 text-gray-900 dark:text-gray-200">
                    {impressions}
                </p>
                <div className="flex items-center gap-1.5">
                    <div
                        className="w-1.5 h-1.5 rounded-full"
                        style={{
                            background: score >= 60 ? '#22c55e' : '#f59e0b',
                            boxShadow: `0 0 6px ${score >= 60 ? '#22c55e' : '#f59e0b'}`,
                        }}
                    />
                    <span className="text-xs text-gray-500 dark:text-gray-400 transition-colors duration-300">
                        {score >= 75
                            ? 'Excellent visibility'
                            : score >= 50
                                ? 'Good — room to grow'
                                : 'Needs improvement'}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default SeoScoreCard;
