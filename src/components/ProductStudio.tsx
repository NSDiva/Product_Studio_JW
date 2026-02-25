import React, { useState } from 'react';
import { FileCode2, Copy, Sparkles, Globe, Link } from 'lucide-react';
import ProgressBar from './ProgressBar';
import KeywordInput from './KeywordInput';
import SeoScoreCard from './SeoScoreCard';
import Toast from './Toast';
import { generateMetaTags, type ProductState } from '../utils/metaTagGenerator';

interface ProductStudioProps {
    state: ProductState;
    onChange: (updates: Partial<ProductState>) => void;
    seoScore: number;
    impressions: string;
    onApply: () => void;
    onCopy: () => void;
}

const TITLE_MAX = 60;
const DESC_MAX = 160;

const ProductStudio: React.FC<ProductStudioProps> = ({
    state,
    onChange,
    seoScore,
    impressions,
    onApply,
    onCopy,
}) => {
    const titleOver = state.productTitle.length > TITLE_MAX;
    const descOver = state.seoDescription.length > DESC_MAX;

    const [toastMessage, setToastMessage] = useState('');
    const [toastVisible, setToastVisible] = useState(false);
    const [toastType, setToastType] = useState<'success' | 'warning'>('success');

    const validateInputs = () => {
        if (
            !state.productTitle.trim() ||
            !state.seoDescription.trim() ||
            state.targetKeywords.length === 0 ||
            !state.imageUrl.trim() ||
            !state.canonicalUrl.trim()
        ) {
            return false;
        }
        return true;
    };

    const handleApplyClick = () => {
        if (validateInputs()) {
            onApply();
            setToastMessage('Applied change');
            setToastType('success');
            setToastVisible(true);
        } else {
            setToastMessage('Fill all input values first');
            setToastType('warning');
            setToastVisible(true);
        }
    };

    const handleCopyClick = async () => {
        if (validateInputs()) {
            const tags = generateMetaTags(state);
            try {
                await navigator.clipboard.writeText(tags);
            } catch {
                const el = document.createElement('textarea');
                el.value = tags;
                document.body.appendChild(el);
                el.select();
                document.execCommand('copy');
                document.body.removeChild(el);
            }
            onCopy();
            setToastMessage('Copy to clipboard');
            setToastType('success');
            setToastVisible(true);
        } else {
            setToastMessage('Fill all input values first');
            setToastType('warning');
            setToastVisible(true);
        }
    };

    const charColor = (current: number, max: number) => {
        const pct = (current / max) * 100;
        if (current > max || pct > 90) return '#ef4444';
        if (pct > 60) return '#f59e0b';
        return '#6b7280';
    };

    return (
        <div
            className="flex flex-col gap-5 h-full overflow-y-auto"
            style={{ paddingRight: '2px' }}>
            {/* Header */}
            <div className="flex items-center gap-3">
                <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center bg-cyan-100 dark:bg-[rgba(0,242,255,0.1)] border border-cyan-200 dark:border-[rgba(0,242,255,0.2)] transition-colors duration-300">
                    <Sparkles size={15} className="text-cyan-600 dark:text-[#00f2ff]" />
                </div>
                <div>
                    <h2 className="text-sm font-bold text-gray-900 dark:text-white leading-none transition-colors duration-300">
                        Product Studio
                    </h2>
                    <p className="text-xs mt-0.5 text-gray-500 dark:text-gray-400 transition-colors duration-300">
                        Optimize your product metadata
                    </p>
                </div>
            </div>

            {/* Product Title */}
            <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 transition-colors duration-300">
                        Product Title
                    </label>
                    <span
                        className="text-xs font-mono tabular-nums transition-colors duration-300"
                        style={{ color: charColor(state.productTitle.length, TITLE_MAX) }}>
                        {state.productTitle.length}/{TITLE_MAX}
                    </span>
                </div>
                <input
                    type="text"
                    value={state.productTitle}
                    onChange={(e) => onChange({ productTitle: e.target.value })}
                    placeholder="e.g. Premium Wireless Noise-Cancelling Headphones"
                    maxLength={TITLE_MAX + 20}
                    className={`w-full min-h-[44px] rounded-xl px-4 py-3 text-sm text-gray-900 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-600 transition-all duration-200 bg-white dark:bg-white/[0.04] border ${titleOver ? 'border-red-500 dark:border-red-500/40' : 'border-gray-200 dark:border-white/10'}`}
                />
                <ProgressBar current={state.productTitle.length} max={TITLE_MAX} />
            </div>

            {/* SEO Description */}
            <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 transition-colors duration-300">
                        SEO Description
                    </label>
                    <span
                        className="text-xs font-mono tabular-nums transition-colors duration-300"
                        style={{ color: charColor(state.seoDescription.length, DESC_MAX) }}>
                        {state.seoDescription.length}/{DESC_MAX}
                    </span>
                </div>
                <textarea
                    value={state.seoDescription}
                    onChange={(e) => onChange({ seoDescription: e.target.value })}
                    placeholder="Write a compelling description that encourages clicks from search results..."
                    rows={3}
                    maxLength={DESC_MAX + 50}
                    className={`w-full min-h-[44px] rounded-xl px-4 py-3 text-sm text-gray-900 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-600 resize-none transition-all duration-200 bg-white dark:bg-white/[0.04] border ${descOver ? 'border-red-500 dark:border-red-500/40' : 'border-gray-200 dark:border-white/10'}`}
                />
                <ProgressBar current={state.seoDescription.length} max={DESC_MAX} />
            </div>

            {/* Target Keywords */}
            <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 transition-colors duration-300">
                        Target Keywords
                    </label>
                    <span className="text-xs text-gray-500 dark:text-gray-400 transition-colors duration-300">
                        {state.targetKeywords.length} added
                    </span>
                </div>
                <KeywordInput
                    keywords={state.targetKeywords}
                    onChange={(targetKeywords) => onChange({ targetKeywords })}
                />
            </div>

            {/* Image URL */}
            <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 transition-colors duration-300">
                    Image URL
                </label>
                <div className="relative">
                    <Globe size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 transition-colors duration-300" />
                    <input
                        type="url"
                        value={state.imageUrl}
                        onChange={(e) => onChange({ imageUrl: e.target.value })}
                        placeholder="https://cdn.yourstore.com/product.jpg"
                        className="w-full min-h-[44px] rounded-xl pl-9 pr-4 py-3 text-sm text-gray-900 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-600 transition-all duration-200 bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/10"
                    />
                </div>
            </div>

            {/* Canonical URL */}
            <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 transition-colors duration-300">
                    Canonical URL
                </label>
                <div className="relative">
                    <Link size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 transition-colors duration-300" />
                    <input
                        type="url"
                        value={state.canonicalUrl}
                        onChange={(e) => onChange({ canonicalUrl: e.target.value })}
                        placeholder="https://yourstore.com/products/headphones"
                        className="w-full min-h-[44px] rounded-xl pl-9 pr-4 py-3 text-sm text-gray-900 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-600 transition-all duration-200 bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/10"
                    />
                </div>
            </div>

            {/* SEO Stats */}
            <SeoScoreCard score={seoScore} impressions={impressions} />

            {/* Divider */}
            <div className="h-px bg-gray-200 dark:bg-white/[0.06] transition-colors duration-300" />

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
                <button
                    onClick={handleApplyClick}
                    className="flex-1 flex items-center justify-center gap-2 py-3 min-h-[44px] rounded-xl text-sm font-semibold transition-all duration-200 active:scale-95 text-white dark:text-[#0a0a0a]"
                    style={{
                        background: 'linear-gradient(135deg, #00f2ff, #0080ff)',
                        boxShadow: '0 4px 16px rgba(0, 242, 255, 0.25)',
                    }}>
                    <Sparkles size={15} />
                    Apply Changes
                </button>
                <button
                    onClick={handleCopyClick}
                    className="flex-1 flex items-center justify-center gap-2 py-3 min-h-[44px] rounded-xl text-sm font-semibold transition-all duration-200 active:scale-95 bg-white dark:bg-white/[0.06] text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-white/10 shadow-sm dark:shadow-none hover:bg-gray-50 dark:hover:bg-white/[0.08]">
                    <Copy size={15} />
                    Copy Meta Tags
                </button>
            </div>

            {/* Meta Code Preview */}
            <div className="flex items-center gap-2 mt-1">
                <FileCode2 size={12} className="text-gray-400 dark:text-gray-500 transition-colors duration-300" />
                <span className="text-xs text-gray-500 dark:text-gray-400 transition-colors duration-300">
                    Meta tags will be generated on copy
                </span>
            </div>

            <Toast
                message={toastMessage}
                visible={toastVisible}
                onHide={() => setToastVisible(false)}
                type={toastType}
            />
        </div>
    );
};

export default ProductStudio;
