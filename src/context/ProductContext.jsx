import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { products as seedProducts, categories as seedCategories } from '../data/products';

const STORAGE_KEY = 'fabric_products';
const CATS_KEY = 'fabric_categories';

const ProductContext = createContext(null);

function loadFromStorage() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

function loadCatsFromStorage() {
    try {
        const raw = localStorage.getItem(CATS_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

export function ProductProvider({ children }) {
    const [products, setProducts] = useState(() => {
        const stored = loadFromStorage();
        return stored ?? seedProducts;
    });

    const [categories, setCategories] = useState(() => {
        const stored = loadCatsFromStorage();
        return stored ?? seedCategories;
    });

    // Persist whenever products change
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    }, [products]);

    useEffect(() => {
        localStorage.setItem(CATS_KEY, JSON.stringify(categories));
    }, [categories]);

    const addProduct = useCallback((product) => {
        setProducts(prev => {
            const maxId = prev.reduce((m, p) => Math.max(m, p.id), 0);
            const newProduct = { ...product, id: maxId + 1 };
            return [...prev, newProduct];
        });
        // auto-add new category if needed
        if (product.category) {
            setCategories(prev =>
                prev.includes(product.category) ? prev : [...prev, product.category]
            );
        }
    }, []);

    const editProduct = useCallback((id, updates) => {
        setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
        if (updates.category) {
            setCategories(prev =>
                prev.includes(updates.category) ? prev : [...prev, updates.category]
            );
        }
    }, []);

    const deleteProduct = useCallback((id) => {
        setProducts(prev => prev.filter(p => p.id !== id));
    }, []);

    const resetToSeed = useCallback(() => {
        setProducts(seedProducts);
        setCategories(seedCategories);
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem(CATS_KEY);
    }, []);

    return (
        <ProductContext.Provider value={{
            products,
            categories,
            addProduct,
            editProduct,
            deleteProduct,
            resetToSeed,
        }}>
            {children}
        </ProductContext.Provider>
    );
}

export const useProducts = () => useContext(ProductContext);
