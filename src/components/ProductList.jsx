import ProductCard from './ProductCard';
import './ProductList.css';

import neonImg from '../assets/neon.png';
import pastelImg from '../assets/pastel.png';
import techImg from '../assets/tech.png';

const products = [
  { id: 1, name: "Neon Flux Backpack", category: "Urban", price: 89.99, image: neonImg },
  { id: 2, name: "Pastel Dreamer", category: "Lifestyle", price: 74.99, image: pastelImg },
  { id: 3, name: "Techwear Stealth", category: "Performance", price: 119.99, image: techImg },
];

const ProductList = () => {
  return (
    <section className="product-list-section" id="featured">
      <div className="container">
        <div className="section-header">
          <h2><span className="text-gradient">Featured</span> Collection</h2>
          <p>Handpicked bags for the new semester.</p>
        </div>
        <div className="product-grid">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductList;
