import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAppContext } from '../Context';
import HomeProduct from './home_product';
import './search.css';

function Search() {
  const { searchQuery } = useLocation().state || {};
  const [searchTerm, setSearchTerm] = useState(searchQuery || '');
  const [searchResults, setSearchResults] = useState([]);
  const { cartItems, favorites } = useAppContext();

  // Sample products data (same as in home.js and shop.js)
  const allProducts = [
    {
      id: 1,
      name: "Gold Plated Earrings",
      price: "₹299",
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop",
      description: "Elegant gold plated earrings with pearl embellishments",
      category: "Earrings"
    },
    {
      id: 2,
      name: "Diamond Necklace",
      price: "₹599",
      rating: 5,
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop",
      description: "Stunning diamond-shaped pendant necklace",
      category: "Necklaces"
    },
    {
      id: 3,
      name: "Kundan Bangles",
      price: "₹399",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop",
      description: "Traditional kundan bangles set with colorful stones",
      category: "Bangles"
    },
    {
      id: 4,
      name: "Oxidized Ring Set",
      price: "₹249",
      rating: 4.3,
      image: "https://images.unsplash.com/photo-1515562141207-5dab665c8602?w=400&h=400&fit=crop",
      description: "Antique oxidized ring set with intricate designs",
      category: "Rings"
    },
    {
      id: 5,
      name: "Pearl Choker",
      price: "₹449",
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop",
      description: "Delicate pearl choker necklace for special occasions",
      category: "Necklaces"
    },
    {
      id: 6,
      name: "Jhumka Earrings",
      price: "₹349",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop",
      description: "Traditional jhumka earrings with golden finish",
      category: "Earrings"
    },
    {
      id: 7,
      name: "Statement Bracelet",
      price: "₹329",
      rating: 4.4,
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop",
      description: "Bold statement bracelet for everyday wear",
      category: "Bangles"
    },
    {
      id: 8,
      name: "Cluster Rings",
      price: "₹279",
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1515562141207-5dab665c8602?w=400&h=400&fit=crop",
      description: "Cluster rings with multiple gemstone arrangements",
      category: "Rings"
    },
    {
      id: 9,
      name: "Silver Bangle",
      price: "₹199",
      rating: 4.2,
      image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop",
      description: "Classic silver bangle for all occasions",
      category: "Bangles"
    },
    {
      id: 10,
      name: "Pearl Earrings",
      price: "₹379",
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop",
      description: "Delicate pearl earrings for formal events",
      category: "Earrings"
    },
    {
      id: 11,
      name: "Long Pendant",
      price: "₹489",
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop",
      description: "Elegant long pendant with gemstone details",
      category: "Necklaces"
    },
    {
      id: 12,
      name: "Gold Ring",
      price: "₹299",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1515562141207-5dab665c8602?w=400&h=400&fit=crop",
      description: "Beautiful gold ring with intricate patterns",
      category: "Rings"
    }
  ];

  // Function to perform search
  const performSearch = (term) => {
    if (!term.trim()) {
      setSearchResults([]);
      return;
    }

    const results = allProducts.filter(product => 
      product.name.toLowerCase().includes(term.toLowerCase()) ||
      product.description.toLowerCase().includes(term.toLowerCase()) ||
      product.category.toLowerCase().includes(term.toLowerCase())
    );

    setSearchResults(results);
  };

  // Perform search when search term changes
  useEffect(() => {
    performSearch(searchTerm);
  }, [searchTerm]);

  // Handle search form submission
  const handleSearch = (e) => {
    e.preventDefault();
    performSearch(searchTerm);
  };

  return (
    <div className="search-page">
      <div className="search-header">
        <h1>Search Results</h1>
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search for products..."
            className="search-input"
          />
          <button type="submit" className="search-button">Search</button>
        </form>
      </div>

      <div className="search-results">
        {searchTerm && searchResults.length === 0 && searchTerm.trim() ? (
          <div className="no-results">
            <h2>No products found for "{searchTerm}"</h2>
            <p>Try searching for something else</p>
          </div>
        ) : searchTerm && searchResults.length > 0 ? (
          <>
            <h2>Found {searchResults.length} result(s) for "{searchTerm}"</h2>
            <div className="product-grid">
              {searchResults.map((product) => (
                <HomeProduct key={product.id} product={product} />
              ))}
            </div>
          </>
        ) : searchTerm ? null : (
          <div className="search-instructions">
            <h2>Search for Products</h2>
            <p>Enter a product name, category, or description in the search box above</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Search;