import { useState, useRef, Suspense } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Sphere, Float } from '@react-three/drei';
import { ArrowLeft, ShoppingBag, Heart, Star, Ruler, RotateCcw } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import './ProductDetail.css';

function ProductOrb({ color }) {
    const mesh = useRef();
    useFrame(state => {
        if (mesh.current) {
            mesh.current.rotation.x = state.clock.elapsedTime * 0.3;
            mesh.current.rotation.y = state.clock.elapsedTime * 0.4;
        }
    });
    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
            <Sphere ref={mesh} args={[1.6, 64, 64]}>
                <MeshDistortMaterial
                    color={color || '#c9a96e'}
                    distort={0.4}
                    speed={3}
                    metalness={0.9}
                    roughness={0.1}
                />
            </Sphere>
        </Float>
    );
}

export default function ProductDetail() {
    const { id } = useParams();
    const { products } = useProducts();
    const product = products.find(p => p.id === parseInt(id));
    const { addToCart } = useCart();

    const [selectedSize, setSelectedSize] = useState('');
    const [selectedColor, setSelectedColor] = useState(0);
    const [liked, setLiked] = useState(false);
    const [added, setAdded] = useState(false);
    const [activeTab, setActiveTab] = useState('description');

    if (!product) {
        return (
            <div className="not-found container">
                <h2>Product not found</h2>
                <Link to="/shop" className="btn-primary">Back to Shop</Link>
            </div>
        );
    }

    const handleAddToCart = () => {
        if (!selectedSize) return;
        addToCart(product, selectedSize, product.colors[selectedColor]);
        setAdded(true);
        setTimeout(() => setAdded(false), 2500);
    };

    const relatedProducts = products.filter(p => p.id !== product.id && p.category === product.category).slice(0, 3);
    const otherProducts = products.filter(p => p.id !== product.id).slice(0, 3 - relatedProducts.length);
    const suggestions = [...relatedProducts, ...otherProducts].slice(0, 3);

    return (
        <motion.main
            className="product-detail"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="container">
                <Link to="/shop" className="back-btn">
                    <ArrowLeft size={16} /> Back to Shop
                </Link>

                <div className="pd__grid">
                    {/* Left: Images + 3D */}
                    <div className="pd__media">
                        <div className="pd__main-img-wrap">
                            <img src={product.image} alt={product.name} className="pd__main-img" />
                            {product.badge && (
                                <span className={`product-card__badge badge--${product.badge.toLowerCase()}`}>
                                    {product.badge}
                                </span>
                            )}
                        </div>

                        <div className="pd__3d-viewer">
                            <div className="pd__3d-label">
                                <RotateCcw size={12} /> 3D View
                            </div>
                            <Canvas camera={{ position: [0, 0, 4], fov: 50 }} style={{ height: '100%' }} gl={{ alpha: true }}>
                                <ambientLight intensity={0.3} />
                                <pointLight position={[3, 3, 3]} intensity={1.5} color="#c9a96e" />
                                <pointLight position={[-3, -2, -2]} intensity={0.6} color="#ffffff" />
                                <Suspense fallback={null}>
                                    <ProductOrb color={product.colors[selectedColor]} />
                                </Suspense>
                            </Canvas>
                        </div>
                    </div>

                    {/* Right: Info */}
                    <div className="pd__info">
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2, duration: 0.7 }}
                        >
                            <div className="pd__category">{product.category}</div>
                            <h1 className="pd__name">{product.name}</h1>

                            <div className="pd__rating">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star
                                        key={i}
                                        size={14}
                                        fill={i < Math.floor(product.rating) ? 'var(--accent-2)' : 'none'}
                                        color="var(--accent-2)"
                                    />
                                ))}
                                <span className="pd__rating-text">{product.rating} ({product.reviews} reviews)</span>
                            </div>

                            <div className="pd__price-row">
                                <span className="pd__price">${product.price.toLocaleString()}</span>
                                {product.originalPrice && (
                                    <>
                                        <span className="pd__original-price">${product.originalPrice.toLocaleString()}</span>
                                        <span className="pd__discount-badge">
                                            -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                                        </span>
                                    </>
                                )}
                            </div>
                            <div className="thin-rule" />

                            {/* Color */}
                            <div className="pd__option-group">
                                <label className="pd__option-label">
                                    Color <span className="pd__option-value" style={{ color: product.colors[selectedColor] }}>
                                        ■
                                    </span>
                                </label>
                                <div className="pd__colors">
                                    {product.colors.map((c, i) => (
                                        <button
                                            key={i}
                                            className={`pd__color-btn ${selectedColor === i ? 'active' : ''}`}
                                            style={{ background: c }}
                                            onClick={() => setSelectedColor(i)}
                                            aria-label={`Color ${i + 1}`}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Size */}
                            <div className="pd__option-group">
                                <label className="pd__option-label">
                                    Size
                                    <button className="size-guide-btn" id="size-guide-btn">
                                        <Ruler size={12} /> Size Guide
                                    </button>
                                </label>
                                <div className="pd__sizes">
                                    {product.sizes.map(size => (
                                        <button
                                            key={size}
                                            className={`pd__size-btn ${selectedSize === size ? 'active' : ''}`}
                                            onClick={() => setSelectedSize(size)}
                                            id={`size-${size}`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                                {!selectedSize && (
                                    <p className="size-hint">Please select a size to continue</p>
                                )}
                            </div>

                            {/* Actions */}
                            <div className="pd__actions">
                                <motion.button
                                    className={`btn-primary pd__add-btn ${!selectedSize ? 'disabled' : ''} ${added ? 'added' : ''}`}
                                    onClick={handleAddToCart}
                                    disabled={!selectedSize}
                                    whileTap={selectedSize ? { scale: 0.97 } : {}}
                                    id="add-to-cart-btn"
                                >
                                    <ShoppingBag size={16} />
                                    {added ? 'Added to Cart ✓' : 'Add to Cart'}
                                </motion.button>
                                <button
                                    className={`pd__wish-btn ${liked ? 'active' : ''}`}
                                    onClick={() => setLiked(!liked)}
                                    id="wishlist-btn"
                                >
                                    <Heart size={18} fill={liked ? 'var(--accent-2)' : 'none'} color={liked ? 'var(--accent-2)' : 'var(--muted-2)'} />
                                </button>
                            </div>

                            {/* Material + Shipping */}
                            <div className="pd__perks">
                                {[
                                    '🚚 Free shipping over $200',
                                    `🧵 ${product.material}`,
                                    '↩️ Free returns within 30 days',
                                    '🔐 Secure checkout',
                                ].map(perk => (
                                    <div key={perk} className="pd__perk">{perk}</div>
                                ))}
                            </div>

                            {/* Tabs */}
                            <div className="pd__tabs">
                                <div className="pd__tab-list">
                                    {['description', 'details', 'care'].map(tab => (
                                        <button
                                            key={tab}
                                            className={`pd__tab-btn ${activeTab === tab ? 'active' : ''}`}
                                            onClick={() => setActiveTab(tab)}
                                            id={`tab-${tab}`}
                                        >
                                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                                        </button>
                                    ))}
                                </div>

                                <motion.div
                                    key={activeTab}
                                    className="pd__tab-content"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4 }}
                                >
                                    {activeTab === 'description' && <p>{product.description}</p>}
                                    {activeTab === 'details' && (
                                        <ul>
                                            <li>Material: {product.material}</li>
                                            <li>Category: {product.category}</li>
                                            <li>Available Sizes: {product.sizes.join(', ')}</li>
                                            <li>Rating: {product.rating}/5 ({product.reviews} reviews)</li>
                                        </ul>
                                    )}
                                    {activeTab === 'care' && (
                                        <ul>
                                            <li>Dry clean recommended</li>
                                            <li>Do not tumble dry</li>
                                            <li>Iron on low heat if needed</li>
                                            <li>Store in dust bag provided</li>
                                        </ul>
                                    )}
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Related */}
                {suggestions.length > 0 && (
                    <div className="pd__related">
                        <div className="section-label" style={{ marginBottom: 12 }}>You may also like</div>
                        <h3 className="pd__related-title">Similar <em>Pieces</em></h3>
                        <div className="pd__related-grid">
                            {suggestions.map(p => (
                                <Link to={`/product/${p.id}`} key={p.id} className="pd__related-card">
                                    <img src={p.image} alt={p.name} />
                                    <div className="pd__related-info">
                                        <span>{p.name}</span>
                                        <span>${p.price}</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </motion.main>
    );
}
