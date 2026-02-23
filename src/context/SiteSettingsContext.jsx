import { createContext, useContext, useState, useCallback, useEffect } from 'react';

const SETTINGS_KEY = 'fabric_settings';
const SETTINGS_VERSION = 'menswear-v1'; // bump this to invalidate old cached settings

export const DEFAULT_SETTINGS = {
    // Brand
    brandName: 'FABRIC',

    // Hero
    heroEyebrow: 'Autumn / Winter 2026 — The Gentleman\'s Edit',
    heroTitle: 'Dress like a',
    heroTitleEm: 'gentleman',
    heroSubtitle: "Bespoke formal menswear crafted from the world's finest cloth. Dress shirts, tailored trousers and old money ensembles for the discerning man.",
    heroPrimaryBtn: 'Explore Collection',
    heroSecondaryBtn: 'New Arrivals',

    // Ticker (comma-separated)
    tickerItems: 'Complimentary shipping on orders over $200,New AW26 — The Gentleman\'s Edit,Hand-finished. Impeccably tailored.,100% Premium European cloth,Bespoke dress shirts & formal trousers,Ships to 20+ countries',

    // Stats
    stat1Value: '100%', stat1Label: 'Premium Cloth',
    stat2Value: '20+', stat2Label: 'Countries Shipped',
    stat3Value: '30K+', stat3Label: 'Gentlemen Served',
    stat4Value: 'AW26', stat4Label: 'Latest Collection',

    // Featured section
    featuredLabel: 'The Gentleman\'s Selection',
    featuredTitle: 'Featured',
    featuredTitleEm: 'Pieces',

    // Editorial
    editorialLabel: 'The Fabric Heritage',
    editorialTitle: 'Where tailoring meets',
    editorialTitleEm: 'tradition',
    editorialText: "Every piece in the Fabric collection begins with an unwavering commitment to cloth. Our formal shirts are cut from Oxford poplin and fine herringbone woven at the great mills of England and Italy. Our trousers are pressed and finished by hand — each crease a testament to the craft of the gentleman's wardrobe.",
    editorialBtn: 'Our Heritage',

    // CTA Banner
    ctaLabel: 'Exclusive Access',
    ctaTitle: 'Join the Fabric',
    ctaTitleEm: 'Circle',
    ctaText: 'Early access to new formal collections, private trunk shows and curated style editorials for the modern gentleman.',
    ctaBtn: 'Shop the Collection',

    // Footer
    footerTagline: 'Dressed for',
    footerTaglineEm: 'distinction',
    footerDesc: "Premium formal menswear crafted from the world's finest cloth. Tailored shirts, trousers and old money ensembles for the discerning gentleman.",
    footerCopyright: '© 2026 Fabric. All rights reserved.',
};

function loadSettings() {
    try {
        const raw = localStorage.getItem(SETTINGS_KEY);
        if (!raw) return DEFAULT_SETTINGS;
        const parsed = JSON.parse(raw);
        // If stored data is from an old version, discard it and use fresh defaults
        if (parsed.__version !== SETTINGS_VERSION) {
            localStorage.removeItem(SETTINGS_KEY);
            return DEFAULT_SETTINGS;
        }
        return { ...DEFAULT_SETTINGS, ...parsed };
    } catch {
        return DEFAULT_SETTINGS;
    }
}

const SiteSettingsContext = createContext(null);

export function SiteSettingsProvider({ children }) {
    const [settings, setSettings] = useState(loadSettings);

    useEffect(() => {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify({ ...settings, __version: SETTINGS_VERSION }));
    }, [settings]);

    const updateSettings = useCallback((patch) => {
        setSettings(prev => ({ ...prev, ...patch }));
    }, []);

    const resetSettings = useCallback(() => {
        setSettings(DEFAULT_SETTINGS);
        localStorage.removeItem(SETTINGS_KEY);
    }, []);


    return (
        <SiteSettingsContext.Provider value={{ settings, updateSettings, resetSettings }}>
            {children}
        </SiteSettingsContext.Provider>
    );
}

export const useSiteSettings = () => useContext(SiteSettingsContext);
