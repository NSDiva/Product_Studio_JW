export interface ProductState {
    productTitle: string;
    seoDescription: string;
    targetKeywords: string[];
    imageUrl: string;
    canonicalUrl: string;
}

export function generateMetaTags(state: ProductState): string {
    const { productTitle, seoDescription, imageUrl, canonicalUrl } = state;

    const lines: string[] = [
        '<!-- ========================================= -->',
        '<!-- Product Studio — Generated Meta Tags       -->',
        '<!-- ========================================= -->',
        '',
        '<!-- Standard Meta Tags -->',
        `<title>${escapeHtml(productTitle)}</title>`,
        `<meta name="description" content="${escapeHtml(seoDescription)}" />`,
        canonicalUrl
            ? `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
            : `<!-- <link rel="canonical" href="https://yoursite.com/page" /> -->`,
        '',
        '<!-- Open Graph / Social Media -->',
        `<meta property="og:type" content="product" />`,
        `<meta property="og:title" content="${escapeHtml(productTitle)}" />`,
        `<meta property="og:description" content="${escapeHtml(seoDescription)}" />`,
        imageUrl
            ? `<meta property="og:image" content="${escapeHtml(imageUrl)}" />`
            : `<!-- <meta property="og:image" content="https://yoursite.com/image.jpg" /> -->`,
        canonicalUrl
            ? `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
            : `<!-- <meta property="og:url" content="https://yoursite.com/page" /> -->`,
        '',
        '<!-- Twitter Card -->',
        `<meta name="twitter:card" content="summary_large_image" />`,
        `<meta name="twitter:title" content="${escapeHtml(productTitle)}" />`,
        `<meta name="twitter:description" content="${escapeHtml(seoDescription)}" />`,
        imageUrl
            ? `<meta name="twitter:image" content="${escapeHtml(imageUrl)}" />`
            : `<!-- <meta name="twitter:image" content="https://yoursite.com/image.jpg" /> -->`,
    ];

    return lines.join('\n');
}

function escapeHtml(str: string): string {
    return str
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

export function calculateSeoScore(state: ProductState): number {
    let score = 0;
    const { productTitle, seoDescription, targetKeywords, imageUrl } = state;

    // Title: 0-30 points
    if (productTitle.length >= 10 && productTitle.length <= 60) score += 30;
    else if (productTitle.length > 0) score += 10;

    // Description: 0-30 points
    if (seoDescription.length >= 50 && seoDescription.length <= 160) score += 30;
    else if (seoDescription.length > 0) score += 10;

    // Keywords: 0-20 points
    if (targetKeywords.length >= 3) score += 20;
    else if (targetKeywords.length > 0) score += targetKeywords.length * 5;

    // Image: 0-10 points
    if (imageUrl.length > 0) score += 10;

    // Keyword in title: 0-10 points
    if (
        targetKeywords.length > 0 &&
        targetKeywords.some((kw) =>
            productTitle.toLowerCase().includes(kw.toLowerCase())
        )
    ) {
        score += 10;
    }

    return Math.min(100, score);
}

export function estimateImpressions(score: number): string {
    if (score >= 90) return '12K–18K / mo';
    if (score >= 75) return '7K–12K / mo';
    if (score >= 60) return '4K–7K / mo';
    if (score >= 40) return '1K–4K / mo';
    if (score >= 20) return '200–1K / mo';
    return '< 200 / mo';
}
