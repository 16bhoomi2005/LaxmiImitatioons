import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { database, ref, get, set } from './FirebaseConfig';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const { isAuthenticated, user } = useAuth0();
  const [cartItems, setCartItems] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [firebaseInitialized, setFirebaseInitialized] = useState(false);

  // Load cart and favorites from localStorage on initial render
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    const savedFavorites = localStorage.getItem('favorites');
    
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
    
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  // Sync with Firebase when user logs in/out
  useEffect(() => {
    if (isAuthenticated && user) {
      loadUserDataFromFirebase();
    }
  }, [isAuthenticated, user]);

  // Load user data from Firebase
  const loadUserDataFromFirebase = async () => {
    if (!user) return;
    
    try {
      const userId = user.sub; // Auth0 user ID
      
      // Get cart data from Firebase
      const cartRef = ref(database, `users/${userId}/cart`);
      const cartSnapshot = await get(cartRef);
      if (cartSnapshot.exists()) {
        const firebaseCart = cartSnapshot.val();
        setCartItems(firebaseCart);
        // Also save to localStorage
        localStorage.setItem('cart', JSON.stringify(firebaseCart));
      }
      
      // Get favorites data from Firebase
      const favoritesRef = ref(database, `users/${userId}/favorites`);
      const favoritesSnapshot = await get(favoritesRef);
      if (favoritesSnapshot.exists()) {
        const firebaseFavorites = favoritesSnapshot.val();
        setFavorites(firebaseFavorites);
        // Also save to localStorage
        localStorage.setItem('favorites', JSON.stringify(firebaseFavorites));
      }
      
      setFirebaseInitialized(true);
    } catch (error) {
      console.error('Error loading data from Firebase:', error);
    }
  };

  // Save cart and favorites to localStorage when they change
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
    
    // Also save to Firebase if user is authenticated
    if (user && firebaseInitialized && isAuthenticated) {
      const userId = user.sub;
      const cartRef = ref(database, `users/${userId}/cart`);
      set(cartRef, cartItems)
        .catch(error => console.error('Error saving cart to Firebase:', error));
    }
  }, [cartItems, user, firebaseInitialized, isAuthenticated]);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
    
    // Also save to Firebase if user is authenticated
    if (user && firebaseInitialized && isAuthenticated) {
      const userId = user.sub;
      const favoritesRef = ref(database, `users/${userId}/favorites`);
      set(favoritesRef, favorites)
        .catch(error => console.error('Error saving favorites to Firebase:', error));
    }
  }, [favorites, user, firebaseInitialized, isAuthenticated]);

  // Add item to cart
  const addToCart = (product) => {
    if (!isAuthenticated) {
      setShowLoginPrompt(true);
      setTimeout(() => setShowLoginPrompt(false), 3000); // Hide after 3 seconds
      return;
    }

    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      let newItems;
      
      if (existingItem) {
        newItems = prevItems.map(item =>
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      } else {
        newItems = [...prevItems, { ...product, quantity: 1 }];
      }
      
      // Save to Firebase
      if (user && firebaseInitialized) {
        const userId = user.sub;
        const cartRef = ref(database, `users/${userId}/cart`);
        set(cartRef, newItems)
          .catch(error => console.error('Error saving cart to Firebase:', error));
      }
      
      return newItems;
    });
  };

  // Remove item from cart
  const removeFromCart = (productId) => {
    setCartItems(prevItems => {
      const newItems = prevItems.filter(item => item.id !== productId);
      
      // Save to Firebase
      if (user && firebaseInitialized && isAuthenticated) {
        const userId = user.sub;
        const cartRef = ref(database, `users/${userId}/cart`);
        set(cartRef, newItems)
          .catch(error => console.error('Error saving cart to Firebase:', error));
      }
      
      return newItems;
    });
  };

  // Update item quantity in cart
  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    
    setCartItems(prevItems => {
      const newItems = prevItems.map(item =>
        item.id === productId ? { ...item, quantity } : item
      );
      
      // Save to Firebase
      if (user && firebaseInitialized && isAuthenticated) {
        const userId = user.sub;
        const cartRef = ref(database, `users/${userId}/cart`);
        set(cartRef, newItems)
          .catch(error => console.error('Error saving cart to Firebase:', error));
      }
      
      return newItems;
    });
  };

  // Toggle favorite
  const toggleFavorite = (product) => {
    if (!isAuthenticated) {
      setShowLoginPrompt(true);
      setTimeout(() => setShowLoginPrompt(false), 3000); // Hide after 3 seconds
      return;
    }

    setFavorites(prevFavorites => {
      const isFavorite = prevFavorites.some(item => item.id === product.id);
      let newFavorites;
      
      if (isFavorite) {
        newFavorites = prevFavorites.filter(item => item.id !== product.id);
      } else {
        newFavorites = [...prevFavorites, product];
      }
      
      // Save to Firebase
      if (user && firebaseInitialized && isAuthenticated) {
        const userId = user.sub;
        const favoritesRef = ref(database, `users/${userId}/favorites`);
        set(favoritesRef, newFavorites)
          .catch(error => console.error('Error saving favorites to Firebase:', error));
      }
      
      return newFavorites;
    });
  };

  // Check if item is in cart
  const isInCart = (productId) => {
    return cartItems.some(item => item.id === productId);
  };

  // Check if item is in favorites
  const isInFavorites = (productId) => {
    return favorites.some(item => item.id === productId);
  };

  // Get cart total
  const getCartTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = parseInt(item.price.replace(/[^\d]/g, '')); // Extract numeric value from price
      return total + (price * item.quantity);
    }, 0);
  };

  // Get cart item count
  const getCartItemCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };

  const contextValue = {
    cartItems,
    favorites,
    showLoginPrompt,
    addToCart,
    removeFromCart,
    updateQuantity,
    toggleFavorite,
    isInCart,
    isInFavorites,
    getCartTotal,
    getCartItemCount
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
      {showLoginPrompt && (
        <div className="login-prompt-overlay">
          <div className="login-prompt">
            <p>Please login to add items to cart or favorites</p>
          </div>
        </div>
      )}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};