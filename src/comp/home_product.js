import { useAppContext } from '../Context';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import "./home_product.css";

function HomeProduct({ product }) {
  const { addToCart, toggleFavorite, isInCart, isInFavorites } = useAppContext();
  const [isHovered, setIsHovered] = useState(false);
  
  const handleAddToCart = () => {
    addToCart(product);
  };
  
  const handleToggleFavorite = () => {
    toggleFavorite(product);
  };
  
  const isFavorite = isInFavorites(product.id);
  const inCart = isInCart(product.id);
  
  return (
    <div 
      className="product-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="product-image-container">
        <img 
          src={product.image} 
          alt={product.name}
          className="product-image"
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/400x400?text=" + product.name;
          }}
        />
        <span className="product-badge">New</span>
        
        <div className={`product-actions ${isHovered ? 'visible' : ''}`}>
          <button 
            className="favorite-btn"
            onClick={handleToggleFavorite}
            aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          >
            {isFavorite ? <FaHeart className="heart-filled" /> : <FaRegHeart className="heart-outline" />}
          </button>
        </div>
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        
        <div className="product-rating">
          <span className="stars">
            {"⭐".repeat(Math.floor(product.rating))} {product.rating}
          </span>
        </div>
        
        <div className="product-footer">
          <span className="product-price">{product.price}</span>
          <button 
            className={`add-to-cart ${inCart ? 'added' : ''}`}
            onClick={handleAddToCart}
          >
            {inCart ? 'Added ✓' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default HomeProduct;
