import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X, Search } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useSiteSettings } from '../context/SiteSettingsContext';
import './Navbar.css';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const { totalItems, setCartOpen } = useCart();
    const { settings } = useSiteSettings();
    const location = useLocation();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        setMenuOpen(false);
    }, [location]);

    const navLinks = [
        { label: 'Formal Shirts', href: '/shop?category=Formal+Shirts' },
        { label: 'Formal Trousers', href: '/shop?category=Formal+Trousers' },
        { label: 'Old Money', href: '/shop?category=Old+Money' },
    ];


    return (
        <>
            <motion.nav
                className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
            >
                <div className="navbar__inner">
                    <button className="navbar__menu-btn" onClick={() => setMenuOpen(!menuOpen)} id="mobile-menu-btn">
                        {menuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>

                    <div className="navbar__links">
                        {navLinks.map(link => (
                            <Link
                                key={link.label}
                                to={link.href}
                                className={`navbar__link ${location.pathname === link.href ? 'active' : ''}`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    <Link to="/" className="navbar__logo">
                        <span>{settings.brandName}</span>
                    </Link>

                    <div className="navbar__actions">
                        <button className="navbar__icon-btn" id="search-btn" aria-label="Search">
                            <Search size={18} />
                        </button>
                        <button
                            className="navbar__icon-btn navbar__cart-btn"
                            onClick={() => setCartOpen(true)}
                            id="cart-btn"
                            aria-label="Open cart"
                        >
                            <ShoppingBag size={18} />
                            {totalItems > 0 && (
                                <motion.span
                                    className="cart-badge"
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    key={totalItems}
                                >
                                    {totalItems}
                                </motion.span>
                            )}
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        className="mobile-menu"
                        initial={{ opacity: 0, x: '-100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '-100%' }}
                        transition={{ duration: 0.4, ease: 'easeInOut' }}
                    >
                        <div className="mobile-menu__inner">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.label}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 + 0.2 }}
                                >
                                    <Link to={link.href} className="mobile-menu__link">
                                        {link.label}
                                    </Link>
                                </motion.div>
                            ))}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 }}
                            >
                                <Link to="/checkout" className="mobile-menu__link">Checkout</Link>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
