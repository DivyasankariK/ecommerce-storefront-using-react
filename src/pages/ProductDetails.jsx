import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../api/fakeStore';
import { useCart } from '../context/CartContext';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProduct = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getProductById(id);
      setProduct(data);
    } catch (err) {
      setError(err.message || 'Could not load product details.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchProduct();
  }, [fetchProduct]);

  if (loading) return <Loader message="Loading product details..." />;
  if (error || !product) {
    return (
      <div className="details-error">
        <ErrorMessage
          message={error || 'Product not found.'}
          onRetry={fetchProduct}
        />
        <Link to="/" className="btn btn-secondary">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="product-details-page">
      <Link to="/" className="back-link">
        &larr; Back to Products
      </Link>

      <div className="details-layout">
        <div className="details-image-wrapper">
          <img
            src={product.image}
            alt={product.title}
            className="details-image"
          />
        </div>

        <div className="details-info">
          <span className="product-category">{product.category}</span>
          <h1 className="details-title">{product.title}</h1>

          <div className="details-meta">
            <span className="details-price">${product.price.toFixed(2)}</span>
            <span className="product-rating">
              ★ {product.rating?.rate ?? 'N/A'} ({product.rating?.count ?? 0} reviews)
            </span>
          </div>

          <p className="details-description">{product.description}</p>

          <button
            type="button"
            className="btn btn-primary btn-lg"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
