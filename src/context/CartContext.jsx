import { createContext, useContext, useState, useCallback } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState([]);
    const [cartOpen, setCartOpen] = useState(false);

    const addToCart = useCallback((product, size, color) => {
        setCartItems(prev => {
            const key = `${product.id}-${size}-${color}`;
            const existing = prev.find(i => i.key === key);
            if (existing) {
                return prev.map(i => i.key === key ? { ...i, qty: i.qty + 1 } : i);
            }
            return [...prev, { ...product, key, size, color, qty: 1 }];
        });
        setCartOpen(true);
    }, []);

    const removeFromCart = useCallback((key) => {
        setCartItems(prev => prev.filter(i => i.key !== key));
    }, []);

    const updateQty = useCallback((key, qty) => {
        if (qty < 1) return;
        setCartItems(prev => prev.map(i => i.key === key ? { ...i, qty } : i));
    }, []);

    const totalItems = cartItems.reduce((sum, i) => sum + i.qty, 0);
    const subtotal = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);

    return (
        <CartContext.Provider value={{
            cartItems, cartOpen, setCartOpen,
            addToCart, removeFromCart, updateQty,
            totalItems, subtotal,
        }}>
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => useContext(CartContext);
