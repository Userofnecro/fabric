import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, Heart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

export default function ProductCard({ product }) {
    const [hovered, setHovered] = useState(false);
    const [liked, setLiked] = useState(false);
    const { addToCart } = useCart();

    const handleQuickAdd = (e) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product, product.sizes[2] || product.sizes[0], product.colors[0]);
    };

    return (
        <motion.div
            className="product-card"
            onHoverStart={() => setHovered(true)}
            onHoverEnd={() => setHovered(false)}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
        >
            <Link to={`/product/${product.id}`} className="product-card__link">
                <div className="product-card__img-wrap">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="product-card__img"
                    />

                    {product.badge && (
                        <span className={`product-card__badge badge--${product.badge.toLowerCase()}`}>
                            {product.badge}
                        </span>
                    )}

                    <button
                        className={`product-card__wish ${liked ? 'active' : ''}`}
                        onClick={(e) => { e.preventDefault(); setLiked(!liked); }}
                        aria-label="Add to wishlist"
                    >
                        <Heart size={16} fill={liked ? '#c9a96e' : 'none'} />
                    </button>

                    <motion.div
                        className="product-card__overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: hovered ? 1 : 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <motion.button
                            className="product-card__quick-add"
                            onClick={handleQuickAdd}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: hovered ? 0 : 20, opacity: hovered ? 1 : 0 }}
                            transition={{ duration: 0.3, delay: 0.05 }}
                            id={`quick-add-${product.id}`}
                        >
                            <ShoppingBag size={14} />
                            Quick Add
                        </motion.button>
                    </motion.div>

                    {/* 3D shine effect */}
                    <div className={`product-card__shine ${hovered ? 'active' : ''}`} />
                </div>

                <div className="product-card__info">
                    <div className="product-card__category">{product.category}</div>
                    <h3 className="product-card__name">{product.name}</h3>
                    <div className="product-card__footer">
                        <div className="product-card__price">
                            <span className="price-main">${product.price.toLocaleString()}</span>
                            {product.originalPrice && (
                                <span className="price-original">${product.originalPrice.toLocaleString()}</span>
                            )}
                        </div>
                        <div className="product-card__rating">
                            <Star size={10} fill="#c9a96e" color="#c9a96e" />
                            <span>{product.rating}</span>
                        </div>
                    </div>

                    <div className="product-card__colors">
                        {product.colors.slice(0, 3).map((c, i) => (
                            <span
                                key={i}
                                className="color-dot"
                                style={{ background: c }}
                                title={c}
                            />
                        ))}
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}
