import React from 'react';

interface GooglePreviewProps {
    title: string;
    description: string;
    url?: string;
}

const GooglePreview: React.FC<GooglePreviewProps> = ({
    title,
    description,
    url = 'https://yourstore.com › products',
}) => {
    const displayTitle = title || 'Your Product Title';
    const displayDesc =
        description ||
        'Your SEO description will appear here. Write a compelling description that encourages users to click through to your page.';

    return (
        <div
            className="rounded-2xl p-5 fade-in bg-white/50 dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.08] transition-colors duration-300">
            <div className="flex items-center gap-2 mb-3">
                <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: '#34a853' }}
                />
                <span className="text-xs font-semibold tracking-widest uppercase text-gray-500 dark:text-gray-400 transition-colors duration-300">
                    Google Search
                </span>
            </div>

            {/* Simulated Google Result */}
            <div
                className="rounded-xl p-4 bg-white dark:bg-white/[0.02] border border-gray-200 dark:border-white/[0.05] shadow-sm dark:shadow-none transition-colors duration-300">
                {/* Site + Favicon Row */}
                <div className="flex items-center gap-2 mb-1">
                    <div
                        className="w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold text-white"
                        style={{ background: '#4285f4' }}>
                        G
                    </div>
                    <div>
                        <p className="text-xs text-gray-600 dark:text-[#bdc1c6] transition-colors duration-300">
                            {url}
                        </p>
                    </div>
                </div>

                {/* Title */}
                <h3
                    className="text-lg font-medium leading-snug mb-1 transition-all duration-300 text-blue-700 dark:text-[#8ab4f8]"
                    style={{
                        fontFamily: 'arial, sans-serif',
                        fontSize: '1.25rem',
                    }}>
                    {displayTitle.length > 60
                        ? displayTitle.slice(0, 57) + '...'
                        : displayTitle}
                </h3>

                {/* Description */}
                <p
                    className="text-sm leading-relaxed transition-all duration-300 text-gray-700 dark:text-[#bdc1c6]"
                    style={{
                        fontFamily: 'arial, sans-serif',
                        fontSize: '0.875rem',
                        lineHeight: '1.58',
                    }}>
                    {displayDesc.length > 160
                        ? displayDesc.slice(0, 157) + '...'
                        : displayDesc}
                </p>
            </div>
        </div>
    );
};

export default GooglePreview;
