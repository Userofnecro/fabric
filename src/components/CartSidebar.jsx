import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './CartSidebar.css';

export default function CartSidebar() {
    const { cartItems, cartOpen, setCartOpen, removeFromCart, updateQty, subtotal } = useCart();

    return (
        <AnimatePresence>
            {cartOpen && (
                <>
                    <motion.div
                        className="cart-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setCartOpen(false)}
                    />
                    <motion.aside
                        className="cart-sidebar"
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                    >
                        <div className="cart-sidebar__header">
                            <div>
                                <h2 className="cart-sidebar__title">Your Cart</h2>
                                <p className="cart-sidebar__count">{cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}</p>
                            </div>
                            <button className="cart-sidebar__close" onClick={() => setCartOpen(false)} id="close-cart-btn">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="cart-sidebar__body">
                            {cartItems.length === 0 ? (
                                <div className="cart-empty">
                                    <ShoppingBag size={48} strokeWidth={1} />
                                    <p>Your cart is empty</p>
                                    <Link to="/shop" className="btn-primary" onClick={() => setCartOpen(false)}>
                                        Shop Now
                                    </Link>
                                </div>
                            ) : (
                                <div className="cart-items">
                                    {cartItems.map(item => (
                                        <motion.div
                                            key={item.key}
                                            className="cart-item"
                                            layout
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 20 }}
                                        >
                                            <div className="cart-item__img-wrap">
                                                <img src={item.image} alt={item.name} className="cart-item__img" />
                                            </div>
                                            <div className="cart-item__info">
                                                <div className="cart-item__top">
                                                    <div>
                                                        <h4 className="cart-item__name">{item.name}</h4>
                                                        <p className="cart-item__meta">Size: {item.size}</p>
                                                    </div>
                                                    <button className="cart-item__remove" onClick={() => removeFromCart(item.key)}>
                                                        <X size={14} />
                                                    </button>
                                                </div>
                                                <div className="cart-item__bottom">
                                                    <div className="cart-item__qty">
                                                        <button onClick={() => updateQty(item.key, item.qty - 1)} disabled={item.qty <= 1}>
                                                            <Minus size={12} />
                                                        </button>
                                                        <span>{item.qty}</span>
                                                        <button onClick={() => updateQty(item.key, item.qty + 1)}>
                                                            <Plus size={12} />
                                                        </button>
                                                    </div>
                                                    <span className="cart-item__price">${(item.price * item.qty).toLocaleString()}</span>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {cartItems.length > 0 && (
                            <div className="cart-sidebar__footer">
                                <div className="cart-subtotal">
                                    <span>Subtotal</span>
                                    <span>${subtotal.toLocaleString()}</span>
                                </div>
                                <p className="cart-note">Shipping & taxes calculated at checkout</p>
                                <Link
                                    to="/checkout"
                                    className="btn-primary cart-checkout-btn"
                                    onClick={() => setCartOpen(false)}
                                    id="checkout-link"
                                >
                                    Checkout <ArrowRight size={16} />
                                </Link>
                            </div>
                        )}
                    </motion.aside>
                </>
            )}
        </AnimatePresence>
    );
}
