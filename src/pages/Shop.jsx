import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../context/ProductContext';
import './Shop.css';

export default function Shop() {
    const { products, categories } = useProducts();
    const [searchParams, setSearchParams] = useSearchParams();
    const [sortBy, setSortBy] = useState('default');
    const [filterOpen, setFilterOpen] = useState(false);

    // Derive active category directly from URL — no useEffect timing gap
    const urlCat = searchParams.get('category');
    const activeCategory = (urlCat && categories.includes(urlCat)) ? urlCat : 'All';

    function handleCategoryClick(cat) {
        if (cat === 'All') {
            setSearchParams({});
        } else {
            setSearchParams({ category: cat });
        }
    }

    const filtered = useMemo(() => {
        let list = activeCategory === 'All' ? products : products.filter(p => p.category === activeCategory);
        if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
        if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
        if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
        return list;
    }, [activeCategory, sortBy, products]);

    return (
        <motion.main
            className="shop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            {/* Page Header */}
            <div className="shop__header">
                <div className="shop__header-bg" />
                <div className="container shop__header-inner">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.7 }}
                    >
                        <div className="section-label">The Full Edit</div>
                        <h1 className="section-title shop__title">All <em>Collections</em></h1>
                        <div className="thin-rule" />
                    </motion.div>
                </div>
            </div>

            {/* Filters */}
            <div className="shop__controls container">
                <div className="shop__categories">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`category-btn ${activeCategory === cat ? 'active' : ''}`}
                            onClick={() => handleCategoryClick(cat)}

                            id={`cat-${cat.toLowerCase().replace(/\s+/g, '-')}`}

                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="shop__sort">
                    <button className="filter-toggle" onClick={() => setFilterOpen(!filterOpen)}>
                        <SlidersHorizontal size={16} />
                        Filter
                    </button>
                    <select
                        className="sort-select"
                        value={sortBy}
                        onChange={e => setSortBy(e.target.value)}
                        id="sort-select"
                    >
                        <option value="default">Featured</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                        <option value="rating">Top Rated</option>
                    </select>
                </div>
            </div>

            {/* Results count */}
            <div className="container shop__meta">
                <span>{filtered.length} pieces</span>
            </div>

            {/* Product Grid */}
            <div className="container shop__grid">
                <AnimatePresence mode="popLayout">
                    {filtered.map((product, i) => (
                        <motion.div
                            key={product.id}
                            layout
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.4, delay: i * 0.06 }}
                        >
                            <ProductCard product={product} />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </motion.main>
    );
}
