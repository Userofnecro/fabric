import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import HeroCanvas from '../components/HeroCanvas';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../context/ProductContext';
import { useSiteSettings } from '../context/SiteSettingsContext';
import { testimonials } from '../data/products';
import './Home.css';

const fadeUp = {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0 },
};

function AnimatedSection({ children, className, delay = 0 }) {
    const ref = useRef();
    const inView = useInView(ref, { once: true, margin: '-80px' });
    return (
        <motion.div
            ref={ref}
            className={className}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            transition={{ duration: 0.7, ease: [0.22, 0.61, 0.36, 1], delay }}
        >
            {children}
        </motion.div>
    );
}

export default function Home() {
    const { products } = useProducts();
    const { settings } = useSiteSettings();
    const featuredProducts = products.slice(0, 4);

    const tickerItems = settings.tickerItems
        .split(',')
        .map(s => s.trim())
        .filter(Boolean);

    const stats = [
        { value: settings.stat1Value, label: settings.stat1Label },
        { value: settings.stat2Value, label: settings.stat2Label },
        { value: settings.stat3Value, label: settings.stat3Label },
        { value: settings.stat4Value, label: settings.stat4Label },
    ];

    return (
        <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="home"
        >
            {/* HERO */}
            <section className="hero">
                <div className="hero__canvas">
                    <HeroCanvas />
                </div>
                <div className="hero__content">
                    <motion.span
                        className="hero__eyebrow"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.35, duration: 0.6 }}
                    >
                        {settings.heroEyebrow}
                    </motion.span>

                    <motion.h1
                        className="hero__title"
                        initial={{ opacity: 0, y: 36 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.55, duration: 0.8 }}
                    >
                        {settings.heroTitle}<br />
                        <em>{settings.heroTitleEm}</em>
                    </motion.h1>

                    <motion.p
                        className="hero__subtitle"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.85, duration: 0.7 }}
                    >
                        {settings.heroSubtitle}
                    </motion.p>

                    <motion.div
                        className="hero__actions"
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.05, duration: 0.6 }}
                    >
                        <Link to="/shop" className="btn-primary" id="hero-shop-btn">
                            {settings.heroPrimaryBtn} <ArrowRight size={15} />
                        </Link>
                        <Link to="/shop?filter=new" className="btn-outline" id="hero-new-btn">
                            {settings.heroSecondaryBtn}
                        </Link>
                    </motion.div>
                </div>

                <div className="hero__scroll-indicator">
                    <div className="scroll-line" />
                    <span>Scroll</span>
                </div>
            </section>

            {/* TICKER */}
            <div className="ticker" aria-hidden="true">
                <div className="ticker__track">
                    {[...tickerItems, ...tickerItems].map((item, i) => (
                        <span key={i} className="ticker__item">
                            {item}
                            <span className="ticker__sep" />
                        </span>
                    ))}
                </div>
            </div>

            {/* STATS */}
            <section className="stats-banner">
                <div className="container stats-banner__inner">
                    {stats.map((stat, i) => (
                        <AnimatedSection key={stat.label} className="stat-item" delay={i * 0.08}>
                            <span className="stat-value">{stat.value}</span>
                            <span className="stat-label">{stat.label}</span>
                        </AnimatedSection>
                    ))}
                </div>
            </section>

            {/* FEATURED */}
            <section className="featured section-padded">
                <div className="container">
                    <AnimatedSection className="featured__header">
                        <div className="featured__header-text">
                            <div className="section-label">{settings.featuredLabel}</div>
                            <h2 className="section-title">{settings.featuredTitle} <em>{settings.featuredTitleEm}</em></h2>
                        </div>
                        <Link to="/shop" className="btn-outline" id="featured-view-all-btn" style={{ flexShrink: 0 }}>
                            View All <ArrowRight size={14} />
                        </Link>
                    </AnimatedSection>

                    <div className="featured__grid">
                        {featuredProducts.map((product, i) => (
                            <AnimatedSection key={product.id} delay={i * 0.08}>
                                <ProductCard product={product} />
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* EDITORIAL BANNER */}
            <section className="editorial">
                <div className="editorial__img-wrap">
                    <img src="/hero.png" alt="Fabric Editorial" className="editorial__img" />
                </div>
                <div className="editorial__content">
                    <AnimatedSection>
                        <div className="section-label">{settings.editorialLabel}</div>
                        <h2 className="section-title editorial__title">
                            {settings.editorialTitle}<br /><em>{settings.editorialTitleEm}</em>
                        </h2>
                        <div className="thin-rule" />
                        <p className="editorial__text">
                            {settings.editorialText}
                        </p>
                        <a href="#" className="btn-outline" id="editorial-story-btn">
                            {settings.editorialBtn} <ArrowRight size={15} />
                        </a>
                    </AnimatedSection>
                </div>
            </section>

            {/* TESTIMONIALS */}
            <section className="testimonials section-padded">
                <div className="container">
                    <AnimatedSection className="testimonials__header">
                        <div className="section-label">Client Love</div>
                        <h2 className="section-title">What they're <em>saying</em></h2>
                    </AnimatedSection>

                    <div className="testimonials__grid">
                        {testimonials.map((t, i) => (
                            <AnimatedSection key={t.name} className="testimonial-card" delay={i * 0.12}>
                                <div className="testimonial-stars">
                                    {'★'.repeat(t.rating)}
                                </div>
                                <p className="testimonial-text">"{t.text}"</p>
                                <div className="testimonial-author">
                                    <strong>{t.name}</strong>
                                    <span>{t.location}</span>
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA BANNER */}
            <section className="cta-banner section-padded">
                <div className="container cta-banner__inner">
                    <AnimatedSection>
                        <div className="section-label" style={{ color: 'var(--muted)' }}>{settings.ctaLabel}</div>
                        <h2 className="section-title cta-banner__title">
                            {settings.ctaTitle} <em>{settings.ctaTitleEm}</em>
                        </h2>
                        <p className="cta-banner__text">
                            {settings.ctaText}
                        </p>
                        <div className="cta-banner__actions">
                            <Link to="/shop" className="btn-primary" id="cta-shop-btn">
                                {settings.ctaBtn} <ArrowRight size={15} />
                            </Link>
                        </div>
                    </AnimatedSection>
                </div>
            </section>
        </motion.main>
    );
}
