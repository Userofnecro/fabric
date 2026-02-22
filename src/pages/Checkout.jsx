import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CreditCard, Lock, CheckCircle, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Checkout.css';

const steps = ['Cart', 'Shipping', 'Payment', 'Confirm'];

export default function Checkout() {
    const { cartItems, subtotal, removeFromCart } = useCart();
    const [step, setStep] = useState(1);
    const [orderPlaced, setOrderPlaced] = useState(false);

    const [form, setForm] = useState({
        email: '', firstName: '', lastName: '',
        address: '', city: '', country: '', zip: '',
        cardNumber: '', expiry: '', cvv: '', cardName: '',
    });

    const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (step < 2) { setStep(s => s + 1); return; }
        setOrderPlaced(true);
    };

    const shipping = subtotal > 200 ? 0 : 15;
    const tax = Math.round(subtotal * 0.08);
    const total = subtotal + shipping + tax;

    if (orderPlaced) {
        return (
            <motion.main
                className="checkout"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
            >
                <div className="container checkout__success">
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: 'spring', damping: 20 }}
                        className="success-card"
                    >
                        <CheckCircle size={60} color="#c9a96e" strokeWidth={1.5} />
                        <h1 className="success__title">Order Confirmed</h1>
                        <p className="success__subtitle">
                            Thank you for your purchase. You'll receive a confirmation email shortly.
                        </p>
                        <div className="success__order-id">
                            Order #{Math.random().toString(36).slice(2, 10).toUpperCase()}
                        </div>
                        <Link to="/shop" className="btn-primary">
                            Continue Shopping
                        </Link>
                    </motion.div>
                </div>
            </motion.main>
        );
    }

    return (
        <motion.main
            className="checkout"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="container">
                <div className="checkout__header">
                    <Link to="/" className="checkout__logo">FABRIC</Link>
                    <div className="checkout__steps">
                        {steps.map((s, i) => (
                            <div key={s} className={`checkout__step ${i <= step ? 'active' : ''}`}>
                                <span className="step-num">{i + 1}</span>
                                <span className="step-label">{s}</span>
                                {i < steps.length - 1 && <div className="step-line" />}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="checkout__grid">
                    {/* Form */}
                    <div className="checkout__form-wrap">
                        <form onSubmit={handleSubmit}>
                            {step === 1 && (
                                <motion.div
                                    key="shipping"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="form-section"
                                >
                                    <h2 className="form-section__title">Contact & Shipping</h2>

                                    <div className="form-group">
                                        <label className="form-label">Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={form.email}
                                            onChange={handleChange}
                                            placeholder="your@email.com"
                                            className="form-input"
                                            required
                                            id="email-input"
                                        />
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group">
                                            <label className="form-label">First Name</label>
                                            <input type="text" name="firstName" value={form.firstName} onChange={handleChange}
                                                placeholder="First" className="form-input" required id="first-name-input" />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Last Name</label>
                                            <input type="text" name="lastName" value={form.lastName} onChange={handleChange}
                                                placeholder="Last" className="form-input" required id="last-name-input" />
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Address</label>
                                        <input type="text" name="address" value={form.address} onChange={handleChange}
                                            placeholder="Street address" className="form-input" required id="address-input" />
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group">
                                            <label className="form-label">City</label>
                                            <input type="text" name="city" value={form.city} onChange={handleChange}
                                                placeholder="City" className="form-input" required id="city-input" />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">ZIP Code</label>
                                            <input type="text" name="zip" value={form.zip} onChange={handleChange}
                                                placeholder="00000" className="form-input" required id="zip-input" />
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Country</label>
                                        <select name="country" value={form.country} onChange={handleChange} className="form-input" required id="country-input">
                                            <option value="">Select Country</option>
                                            <option>United States</option>
                                            <option>United Kingdom</option>
                                            <option>France</option>
                                            <option>Germany</option>
                                            <option>Italy</option>
                                            <option>Japan</option>
                                            <option>Australia</option>
                                        </select>
                                    </div>

                                    <button type="submit" className="btn-primary checkout-next-btn" id="to-payment-btn">
                                        Continue to Payment →
                                    </button>
                                </motion.div>
                            )}

                            {step === 2 && (
                                <motion.div
                                    key="payment"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="form-section"
                                >
                                    <h2 className="form-section__title">Payment Details</h2>
                                    <div className="secure-badge">
                                        <Lock size={12} /> Secured with 256-bit SSL encryption
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Cardholder Name</label>
                                        <input type="text" name="cardName" value={form.cardName} onChange={handleChange}
                                            placeholder="Name on card" className="form-input" required id="card-name-input" />
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Card Number</label>
                                        <div className="input-icon-wrap">
                                            <input type="text" name="cardNumber" value={form.cardNumber} onChange={handleChange}
                                                placeholder="1234 5678 9012 3456" className="form-input" maxLength={19} required id="card-number-input" />
                                            <CreditCard size={18} className="input-icon" />
                                        </div>
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group">
                                            <label className="form-label">Expiry</label>
                                            <input type="text" name="expiry" value={form.expiry} onChange={handleChange}
                                                placeholder="MM / YY" className="form-input" maxLength={7} required id="expiry-input" />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">CVV</label>
                                            <input type="text" name="cvv" value={form.cvv} onChange={handleChange}
                                                placeholder="•••" className="form-input" maxLength={3} required id="cvv-input" />
                                        </div>
                                    </div>

                                    <div className="checkout-btns">
                                        <button type="button" className="btn-outline" onClick={() => setStep(1)} id="back-to-shipping-btn">
                                            ← Back
                                        </button>
                                        <button type="submit" className="btn-primary checkout-next-btn" id="place-order-btn">
                                            Place Order — ${total.toLocaleString()}
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </form>
                    </div>

                    {/* Order Summary */}
                    <div className="checkout__summary">
                        <h3 className="summary-title">Order Summary</h3>

                        <div className="summary-items">
                            {cartItems.length === 0 ? (
                                <div className="summary-empty">
                                    <ShoppingBag size={32} strokeWidth={1} color="#888" />
                                    <p>Your cart is empty</p>
                                    <Link to="/shop" className="btn-outline" style={{ fontSize: 11 }}>Shop Now</Link>
                                </div>
                            ) : (
                                cartItems.map(item => (
                                    <div key={item.key} className="summary-item">
                                        <div className="summary-item__img">
                                            <img src={item.image} alt={item.name} />
                                            <span className="summary-item__qty">{item.qty}</span>
                                        </div>
                                        <div className="summary-item__info">
                                            <p>{item.name}</p>
                                            <span>Size: {item.size}</span>
                                        </div>
                                        <span className="summary-item__price">${(item.price * item.qty).toLocaleString()}</span>
                                    </div>
                                ))
                            )}
                        </div>

                        <div className="summary-totals">
                            <div className="summary-line">
                                <span>Subtotal</span>
                                <span>${subtotal.toLocaleString()}</span>
                            </div>
                            <div className="summary-line">
                                <span>Shipping</span>
                                <span>{shipping === 0 ? 'Free' : `$${shipping}`}</span>
                            </div>
                            <div className="summary-line">
                                <span>Tax (8%)</span>
                                <span>${tax}</span>
                            </div>
                            <div className="summary-line summary-total">
                                <span>Total</span>
                                <span>${total.toLocaleString()}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.main>
    );
}
