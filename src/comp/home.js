import React from "react";
import "./home.css";
import { Link } from "react-router-dom";
import HomeProduct from "./home_product";

function Home() {
  const products = [
    {
      id: 1,
      name: "Gold Plated Earrings",
      price: "₹299",
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop",
      description: "Elegant gold plated earrings with pearl embellishments"
    },
    {
      id: 2,
      name: "Diamond Necklace",
      price: "₹599",
      rating: 5,
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop",
      description: "Stunning diamond-shaped pendant necklace"
    },
    {
      id: 3,
      name: "Kundan Bangles",
      price: "₹399",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop",
      description: "Traditional kundan bangles set with colorful stones"
    },
    {
      id: 4,
      name: "Oxidized Ring Set",
      price: "₹249",
      rating: 4.3,
      image: "https://images.unsplash.com/photo-1515562141207-5dab665c8602?w=400&h=400&fit=crop",
      description: "Antique oxidized ring set with intricate designs"
    },
    {
      id: 5,
      name: "Pearl Choker",
      price: "₹449",
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop",
      description: "Delicate pearl choker necklace for special occasions"
    },
    {
      id: 6,
      name: "Jhumka Earrings",
      price: "₹349",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop",
      description: "Traditional jhumka earrings with golden finish"
    },
    {
      id: 7,
      name: "Statement Bracelet",
      price: "₹329",
      rating: 4.4,
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop",
      description: "Bold statement bracelet for everyday wear"
    },
    {
      id: 8,
      name: "Cluster Rings",
      price: "₹279",
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1515562141207-5dab665c8602?w=400&h=400&fit=crop",
      description: "Cluster rings with multiple gemstone arrangements"
    }
  ];

  const categories = [
    { name: "Earrings", icon: "👂" },
    { name: "Necklaces", icon: "👗" },
    { name: "Bangles", icon: "💍" },
    { name: "Rings", icon: "💎" }
  ];

  return (
    <div className="home">
      {/* HERO BANNER */}
      <section className="hero-banner" style={{
        backgroundImage: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
      }}>
        <div className="hero-content">
          <h1>✨ Welcome to Laxmi Imitations ✨</h1>
          <p>Explore the finest collection of jewellery & accessories</p>
          <button> <Link to="/shop">Shop Now</Link></button>
        </div>
      </section>

      {/* FEATURED CATEGORIES */}
      <section className="categories">
        <h2>Featured Categories</h2>
        <div className="category-grid">
          {categories.map((category, index) => (
            <div key={index} className="category-card">
              <span className="category-icon">{category.icon}</span>
              <p>{category.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TRENDING PRODUCTS */}
      <section className="trending">
        <h2>✨ Trending Products ✨</h2>
        <div className="product-grid">
          {products.map((product) => (
            <HomeProduct key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="services">
        <h2>Our Services</h2>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">📦</div>
            <h3>Free Shipping</h3>
            <p>Free shipping on all orders above ₹1000. Fast and reliable delivery to your doorstep.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">💳</div>
            <h3>Secure Payment</h3>
            <p>Multiple payment options including credit card, debit card, UPI, and net banking for your convenience.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">🔄</div>
            <h3>Easy Returns</h3>
            <p>30-day easy return policy. If you're not satisfied, return the product for a full refund or exchange.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">💎</div>
            <h3>Quality Guarantee</h3>
            <p>All our jewellery is carefully crafted and quality tested before shipping to ensure premium quality.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">🎁</div>
            <h3>Gift Wrapping</h3>
            <p>Complimentary gift wrapping and personalized messages for all your special occasions.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">💬</div>
            <h3>24/7 Support</h3>
            <p>Dedicated customer support team available round the clock to assist you with any queries or concerns.</p>
          </div>
        </div>
      </section>

      {/* NEWSLETTER SECTION */}
      <section className="newsletter">
        <div className="newsletter-content">
          <h2>Subscribe to Our Newsletter</h2>
          <p>Get exclusive offers, new collections, and fashion tips directly in your inbox!</p>
          <form className="newsletter-form">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              required
            />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Home;
