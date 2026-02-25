import React from 'react';
import { Image } from 'lucide-react';

interface SocialCardProps {
    title: string;
    description: string;
    imageUrl: string;
    url?: string;
}

const SkeletonLoader: React.FC = () => (
    <div
        className="w-full h-48 rounded-xl flex flex-col items-center justify-center gap-3 relative overflow-hidden bg-gray-100 dark:bg-white/[0.03] transition-colors duration-300">
        {/* Shimmer overlay */}
        <div className="shimmer absolute inset-0 rounded-xl" />
        <Image size={32} className="text-gray-400 dark:text-white/15 transition-colors duration-300" />
        <p className="text-xs text-center text-gray-500 dark:text-white/20 transition-colors duration-300 z-10 relative">
            Add an image URL to preview<br />your social card
        </p>
        {/* Decorative grid */}
        <div className="absolute inset-0 opacity-[0.05] dark:opacity-5"
            style={{
                backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 20px, rgba(0,242,255,0.3) 20px, rgba(0,242,255,0.3) 21px), repeating-linear-gradient(90deg, transparent, transparent 20px, rgba(0,242,255,0.3) 20px, rgba(0,242,255,0.3) 21px)',
            }} />
    </div>
);

const SocialCard: React.FC<SocialCardProps> = ({
    title,
    description,
    imageUrl,
    url = 'yourstore.com',
}) => {
    const displayTitle = title || 'Your Product Title';
    const displayDesc =
        description ||
        'Your product description will appear here when shared on social media.';

    return (
        <div
            className="rounded-2xl p-5 fade-in bg-white/50 dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.08] transition-colors duration-300">
            <div className="flex items-center gap-2 mb-3">
                <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: '#1d9bf0' }}
                />
                <span className="text-xs font-semibold tracking-widest uppercase text-gray-500 dark:text-gray-400 transition-colors duration-300">
                    Social Media Card
                </span>
            </div>

            {/* Card Container */}
            <div
                className="rounded-xl overflow-hidden border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none transition-colors duration-300">
                {/* Image Zone */}
                {imageUrl ? (
                    <div className="relative w-full h-48 overflow-hidden">
                        <img
                            src={imageUrl}
                            alt="Social preview"
                            className="w-full h-full object-cover"
                            onError={(e) => {
                                (e.target as HTMLImageElement).style.display = 'none';
                                (e.target as HTMLImageElement).parentElement!.classList.add('error-state');
                            }}
                        />
                        {/* Gradient overlay */}
                        <div
                            className="absolute bottom-0 left-0 right-0 h-20"
                            style={{
                                background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                            }}
                        />
                    </div>
                ) : (
                    <SkeletonLoader />
                )}

                {/* Content Zone */}
                <div className="p-4">
                    <p className="text-xs mb-1.5 uppercase tracking-wider text-gray-500 dark:text-gray-400 transition-colors duration-300">
                        {url}
                    </p>
                    <h4
                        className="font-semibold leading-snug mb-1 transition-all duration-300 text-gray-900 dark:text-gray-200"
                        style={{ fontSize: '0.9375rem' }}>
                        {displayTitle.length > 55
                            ? displayTitle.slice(0, 52) + '...'
                            : displayTitle}
                    </h4>
                    <p className="text-xs leading-relaxed transition-all duration-300 text-gray-600 dark:text-gray-400">
                        {displayDesc.length > 120
                            ? displayDesc.slice(0, 117) + '...'
                            : displayDesc}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SocialCard;
