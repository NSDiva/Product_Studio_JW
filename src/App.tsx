import { useState, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import ProductStudio from './components/ProductStudio';
import GooglePreview from './components/GooglePreview';
import SocialCard from './components/SocialCard';
import useDebounce from './hooks/useDebounce';
import {
  generateMetaTags,
  calculateSeoScore,
  estimateImpressions,
  type ProductState,
} from './utils/metaTagGenerator';

const DEFAULT_STATE: ProductState = {
  productTitle: '',
  seoDescription: '',
  targetKeywords: [],
  imageUrl: '',
  canonicalUrl: '',
};

function App() {
  const [state, setState] = useState<ProductState>(DEFAULT_STATE);
  const [appliedState, setAppliedState] = useState<ProductState>(DEFAULT_STATE);

  // Debounced state drives the live preview (300ms)
  const debouncedState = useDebounce(state, 300);

  // Use debounced state for previews, appliedState for "apply" workflow
  const previewState = debouncedState;

  const handleChange = useCallback((updates: Partial<ProductState>) => {
    setState((prev) => ({ ...prev, ...updates }));
  }, []);

  const handleApply = useCallback(() => {
    setAppliedState(state);
  }, [state]);

  const handleCopy = useCallback(() => {
    // Handling is done in ProductStudio.tsx
  }, []);

  const seoScore = calculateSeoScore(previewState);
  const impressions = estimateImpressions(seoScore);

  return (
    <div className="flex flex-col md:flex-row h-screen md:overflow-hidden bg-gray-50 dark:bg-[#0a0a0a] transition-colors duration-300 overflow-y-auto">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex flex-col md:flex-row flex-1 md:overflow-hidden">
        {/* Left Panel — Smart Content Editor */}
        <div
          className="flex flex-col p-4 md:p-6 md:overflow-y-auto w-full md:w-[400px] lg:w-[420px] xl:w-[480px] border-b md:border-b-0 md:border-r border-gray-200 dark:border-white/5 bg-white/50 dark:bg-white/5 transition-colors duration-300 flex-shrink-0">
          <ProductStudio
            state={state}
            onChange={handleChange}
            seoScore={seoScore}
            impressions={impressions}
            onApply={handleApply}
            onCopy={handleCopy}
          />
        </div>

        {/* Right Panel — Live Previews */}
        <div className="flex-1 flex flex-col md:overflow-y-auto p-4 md:p-6 gap-4 md:gap-5 pb-10 md:pb-6">
          {/* Panel Header */}
          <div className="flex items-center justify-between mb-1">
            <div>
              <h2 className="text-sm font-bold text-gray-900 dark:text-white transition-colors duration-300">Live Previews</h2>
              <p className="text-xs mt-0.5 text-gray-500 dark:text-gray-400 transition-colors duration-300">
                Updates 300ms after you stop typing
              </p>
            </div>
            {/* Live indicator */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-100 dark:bg-[rgba(0,242,255,0.08)] border border-cyan-200 dark:border-[rgba(0,242,255,0.15)] transition-colors duration-300">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 dark:bg-cyan-400"
                style={{ animation: 'pulse-cyan 2s infinite' }} />
              <span className="text-xs font-medium text-cyan-700 dark:text-[#00f2ff] transition-colors duration-300">
                LIVE
              </span>
            </div>
          </div>

          {/* Google Search Snippet */}
          <GooglePreview
            title={previewState.productTitle}
            description={previewState.seoDescription}
            url={
              previewState.canonicalUrl
                ? previewState.canonicalUrl.replace(/^https?:\/\//, '').split('/').join(' › ')
                : 'yourstore.com › products'
            }
          />

          {/* Social Media Card */}
          <SocialCard
            title={previewState.productTitle}
            description={previewState.seoDescription}
            imageUrl={previewState.imageUrl}
            url={
              previewState.canonicalUrl
                ? new URL(previewState.canonicalUrl.startsWith('http')
                  ? previewState.canonicalUrl
                  : `https://${previewState.canonicalUrl}`
                ).hostname
                : 'yourstore.com'
            }
          />

          {/* Meta Tags Code Block (shown after apply) */}
          {(appliedState.productTitle || appliedState.seoDescription) && (
            <div
              className="rounded-2xl p-5 fade-in bg-gray-100 dark:bg-black/40 border border-gray-200 dark:border-white/10 transition-colors duration-300">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-purple-500" />
                <span className="text-xs font-semibold tracking-widest uppercase text-gray-500 dark:text-gray-400 transition-colors duration-300">
                  Generated Meta Tags
                </span>
              </div>
              <pre
                className="text-xs leading-relaxed overflow-x-auto text-gray-700 dark:text-gray-400 transition-colors duration-300"
                style={{
                  fontFamily: '"Fira Code", "JetBrains Mono", monospace',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                }}>
                <code>{generateMetaTags(appliedState)}</code>
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
