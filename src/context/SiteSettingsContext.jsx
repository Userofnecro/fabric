import { createContext, useContext, useState, useCallback, useEffect } from 'react';

const SETTINGS_KEY = 'fabric_settings';

export const DEFAULT_SETTINGS = {
    // Brand
    brandName: 'FABRIC',

    // Hero
    heroEyebrow: 'Spring / Summer 2026',
    heroTitle: 'Dress the',
    heroTitleEm: 'extraordinary',
    heroSubtitle: "Premium clothing crafted from the world's finest materials. Timeless design for the modern individual.",
    heroPrimaryBtn: 'Explore Collection',
    heroSecondaryBtn: 'New Arrivals',

    // Ticker (comma-separated)
    tickerItems: 'Free shipping on orders over $150,New collection — SS26,Natural materials. Timeless craft.,Sustainably sourced,Ships to 15+ countries',

    // Stats
    stat1Value: '100%', stat1Label: 'Natural Materials',
    stat2Value: '15+', stat2Label: 'Countries Shipped',
    stat3Value: '50K+', stat3Label: 'Happy Customers',
    stat4Value: 'SS26', stat4Label: 'Latest Collection',

    // Featured section
    featuredLabel: 'Curated Selection',
    featuredTitle: 'Featured',
    featuredTitleEm: 'Pieces',

    // Editorial
    editorialLabel: 'The Fabric Story',
    editorialTitle: 'Where craft meets',
    editorialTitleEm: 'modernity',
    editorialText: "Every piece in the Fabric collection begins with a single, unwavering commitment: to source only the finest raw materials from the world's most respected mills. From the hills of Tuscany to the fields of Normandy, our fabrics are chosen for their extraordinary quality, texture, and drape.",
    editorialBtn: 'Our Story',

    // CTA Banner
    ctaLabel: 'Exclusive Access',
    ctaTitle: 'Join the Fabric',
    ctaTitleEm: 'Collective',
    ctaText: 'Get early access to new drops, private sales, and curated editorials.',
    ctaBtn: 'Shop Collection',

    // Footer
    footerTagline: 'Dress the',
    footerTaglineEm: 'extraordinary',
    footerDesc: "Premium clothing crafted from the world's finest materials. Timeless design for the modern individual.",
    footerCopyright: '© 2026 Fabric. All rights reserved.',
};

function loadSettings() {
    try {
        const raw = localStorage.getItem(SETTINGS_KEY);
        return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : DEFAULT_SETTINGS;
    } catch {
        return DEFAULT_SETTINGS;
    }
}

const SiteSettingsContext = createContext(null);

export function SiteSettingsProvider({ children }) {
    const [settings, setSettings] = useState(loadSettings);

    useEffect(() => {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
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
