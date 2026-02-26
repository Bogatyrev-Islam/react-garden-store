import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import Loader from "../../components/Loader/Loader";
import { NotFound } from "../NotFound/NotFound";
import "./ProductPage.css";

export function ProductPage() {
  const [amount, setAmount] = useState(1);
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:3333/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data[0]);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [id]);

  const addToCart = () => {
    if (amount === 0) return;

    const currentCart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingItem = currentCart.find((item) => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += amount;
    } else {
      currentCart.push({
        id: product.id,
        title: product.title,
        price: product.discont_price,
        originalPrice: product.price,
        image: product.image,
        quantity: amount,
      });
    }

    localStorage.setItem("cart", JSON.stringify(currentCart));
    window.dispatchEvent(new Event("cartUpdated"));
    setAmount(1);
  };

  if (loading) return <Loader />;
  if (!product) return <NotFound />;

  const discountPercent = product.discont_price
    ? Math.round(
        ((product.price - product.discont_price) / product.price) * 100,
      )
    : null;

  return (
    <div className="product-page">
      <img
        className="page-image"
        src={`http://localhost:3333${product.image}`}
        alt={product.title}
      />
      <div className="page-content">
        <p className="page-title">{product.title}</p>
        <div className="price-section">
          {product.discont_price ? (
            <>
              <h1>${product.discont_price}</h1>
              <span className="discount">${product.price}</span>
            </>
          ) : (
            <h1>${product.price}</h1>
          )}
          {discountPercent && (
            <span className="price-percent">-{discountPercent}%</span>
          )}
        </div>
        <div className="amount-section">
          <div className="amount">
            <button
              className="amount-button"
              onClick={() => setAmount(amount > 1 ? amount - 1 : 1)}
            >
              -
            </button>
            {amount}
            <button
              className="amount-button"
              onClick={() => setAmount(amount + 1)}
            >
              +
            </button>
          </div>
          <button className="page-button" onClick={addToCart}>
            Add to cart
          </button>
        </div>
        <div className="description-section">
          <h3 className="description-title">Description</h3>
          <p className="page-description">{product.description}</p>
        </div>
      </div>
    </div>
  );
}
