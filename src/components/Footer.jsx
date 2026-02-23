import { Link } from 'react-router-dom';
import { Instagram, Twitter, Youtube, ArrowRight } from 'lucide-react';
import { useSiteSettings } from '../context/SiteSettingsContext';
import './Footer.css';

export default function Footer() {
    const { settings } = useSiteSettings();

    return (
        <footer className="footer">
            <div className="footer__top container">
                <div className="footer__brand">
                    <h2 className="footer__logo">{settings.brandName}</h2>
                    <p className="footer__tagline">{settings.footerTagline} <em>{settings.footerTaglineEm}</em></p>
                    <p className="footer__desc">
                        {settings.footerDesc}
                    </p>
                    <div className="footer__social">
                        <a href="#" className="footer__social-link" aria-label="Instagram"><Instagram size={18} /></a>
                        <a href="#" className="footer__social-link" aria-label="Twitter"><Twitter size={18} /></a>
                        <a href="#" className="footer__social-link" aria-label="YouTube"><Youtube size={18} /></a>
                    </div>
                </div>

                <div className="footer__links">
                    <div className="footer__col">
                        <h4 className="footer__col-title">Shop</h4>
                        <ul>
                            <li><Link to="/shop">All Collections</Link></li>
                            <li><Link to="/shop?category=Formal+Shirts">Formal Shirts</Link></li>
                            <li><Link to="/shop?category=Formal+Trousers">Formal Trousers</Link></li>
                            <li><Link to="/shop?category=Old+Money">Old Money</Link></li>
                            <li><Link to="/shop?filter=new">New Arrivals</Link></li>
                        </ul>
                    </div>
                    <div className="footer__col">
                        <h4 className="footer__col-title">Help</h4>
                        <ul>
                            <li><a href="#">Sizing Guide</a></li>
                            <li><a href="#">Shipping &amp; Returns</a></li>
                            <li><a href="#">Care Instructions</a></li>
                            <li><a href="#">Contact Us</a></li>
                            <li><a href="#">FAQ</a></li>
                        </ul>
                    </div>
                    <div className="footer__col">
                        <h4 className="footer__col-title">Company</h4>
                        <ul>
                            <li><a href="#">Our Heritage</a></li>
                            <li><a href="#">Craftsmanship</a></li>
                            <li><a href="#">Bespoke Service</a></li>
                            <li><a href="#">Press</a></li>
                            <li><a href="#">Careers</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer__newsletter">
                    <h4 className="footer__col-title">The Gentleman's Edit</h4>
                    <p>Subscribe for early access to new formal collections and private trunk shows.</p>
                    <form className="newsletter-form" onSubmit={e => e.preventDefault()}>
                        <input
                            type="email"
                            placeholder="Your email address"
                            className="newsletter-input"
                            id="newsletter-email"
                        />
                        <button type="submit" className="newsletter-btn" id="newsletter-submit">
                            <ArrowRight size={16} />
                        </button>
                    </form>
                    <p className="newsletter-note">By subscribing you agree to our Privacy Policy.</p>
                </div>
            </div>

            <div className="footer__bottom container">
                <div className="footer__bottom-inner">
                    <p>{settings.footerCopyright}</p>
                    <div className="footer__legal">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                        <a href="#">Cookies</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
