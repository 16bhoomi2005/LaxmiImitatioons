import React, { useState } from "react";
import "./shop.css";
import HomeProduct from "./home_product";

function Shop() {
  const [filterCategory, setFilterCategory] = useState("All");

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

  const categories = ["All", "Earrings", "Necklaces", "Bangles", "Rings"];

  const filteredProducts = filterCategory === "All" 
    ? allProducts 
    : allProducts.filter(product => product.category === filterCategory);

  return (
    <div className="shop-page">
      {/* SHOP HEADER */}
      <section className="shop-header">
        <h1>✨ Our Collection ✨</h1>
        <p>Browse our exclusive range of jewellery and accessories</p>
      </section>

      {/* FILTER SECTION */}
      <section className="shop-container">
        <div className="filter-sidebar">
          <h3>Filter by Category</h3>
          <div className="filter-buttons">
            {categories.map((category) => (
              <button
                key={category}
                className={`filter-btn ${filterCategory === category ? "active" : ""}`}
                onClick={() => setFilterCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="filter-info">
            <h3>Products Found: {filteredProducts.length}</h3>
            <p className="price-range">Price Range: ₹199 - ₹599</p>
          </div>
        </div>

        {/* PRODUCTS GRID */}
        <div className="shop-products">
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <HomeProduct key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Shop;
