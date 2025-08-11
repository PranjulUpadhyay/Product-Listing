

import ProductCard from '../components/ProductCard';
import './ProductPage.css';

import Product1 from '../images/Product1.jpg';
import Product2 from '../images/Product2.jpg';
import Product3 from '../images/Product3.jpg';

// List of products to display on the page
const products = [
  {
    id: 1,
    image: Product1,
    title: 'Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation.',
    price: 2999,
  },
  {
    id: 2,
    image: Product2,
    title: 'Smart Watch',
    description: 'Track your fitness and notifications with style.',
    price: 1999,
  },
  {
    id: 3,
    image: Product3,
    title: 'Bluetooth Speaker',
    description: 'Portable speaker with deep bass and crystal clear sound.',
    price: 1499,
  },
];


export default function ProductPage() {
  return (
    <div className="product-grid">
      {/* Render a card for each product */}
      {products.map(p => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
