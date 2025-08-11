
// Card component for displaying a single product
export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="product-image-wrap">
        <img className="product-image" src={product.image} alt={product.title} />
      </div>
      <div className="product-title">{product.title}</div>
      <div className="product-desc">{product.description}</div>
      <div className="product-price">{product.price}</div>
      <button className="add-to-cart-btn">Add to Cart</button>
    </div>
  );
}
