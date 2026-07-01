import { createContext, useContext, useState, useEffect } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {
  // --- Initialize state from localStorage if it exists, otherwise use an empty array ---
  const [wishlist, setWishlist] = useState(() => {
    try {
      const savedWishlist = localStorage.getItem("shop_wishlist");
      return savedWishlist ? JSON.parse(savedWishlist) : [];
    } catch (error) {
      console.error("Failed to parse wishlist from localStorage:", error);
      return [];
    }
  });

  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem("shop_cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error("Failed to parse cart from localStorage:", error);
      return [];
    }
  });

  // --- Sync State to localStorage automatically when it changes ---
  useEffect(() => {
    localStorage.setItem("shop_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("shop_cart", JSON.stringify(cart));
  }, [cart]);

  // --- Wishlist Actions ---
  const toggleWishlist = (product) => {
    const productId = product.id || product.name;
    setWishlist((prev) => {
      const exists = prev.some((item) => (item.id || item.name) === productId);
      if (exists) {
        return prev.filter((item) => (item.id || item.name) !== productId);
      } else {
        return [...prev, product];
      }
    });
  };

  const removeWishlistItem = (productId) => {
    setWishlist((prev) =>
      prev.filter((item) => (item.id || item.name) !== productId),
    );
  };

  // --- Cart Actions ---
  const addToCart = (product) => {
    const productId = product.id || product.name;
    setCart((prev) => {
      const existingItem = prev.find(
        (item) => (item.id || item.name) === productId,
      );
      if (existingItem) {
        // If it exists, increment by 1 normally
        return prev.map((item) =>
          (item.id || item.name) === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      // CRITICAL: If it's a brand-new item, set the initial base quantity to item.minOrderQty
      return [...prev, { ...product, quantity: product.inventory?.minimumOrderQuantity || 1 }]; // Default to 1 if minOrderQty is not defined
    });
  };

  const updateQuantity = (productId, amount) => {
    setCart((prev) =>
      prev.map((item) => {
        if ((item.id || item.name) === productId) {
          const newQty = item.quantity + amount;

          // Enforce the floor rule: cannot drop below item.minOrderQty using step controls
          if (newQty < item.minOrderQty) {
            return { ...item, quantity: item.inventory?.minimumOrderQuantity || 1 };
          }

          return { ...item, quantity: newQty };
        }
        return item;
      }),
    );
  };

  const removeFromCart = (productId) => {
    setCart((prev) =>
      prev.filter((item) => (item.id || item.name) !== productId),
    );
  };

  const clearCart = () => setCart([]);

  return (
    <AppContext.Provider
      value={{
        wishlist,
        toggleWishlist,
        removeWishlistItem,
        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider wrapper block");
  }
  return context;
}
