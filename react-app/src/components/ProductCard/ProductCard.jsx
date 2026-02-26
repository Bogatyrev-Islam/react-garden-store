import { Link } from "react-router-dom";
import "./ProductCard.css";

export function ProductCard({ id, title, price, discont_price, image }) {
  const discountPercent = discont_price
    ? Math.round(((price - discont_price) / price) * 100)
    : null;

  const addToCart = () => {
    const currentCart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingItem = currentCart.find((item) => item.id === id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      currentCart.push({
        id,
        title,
        price: discont_price,
        originalPrice: price,
        image,
        quantity: 1,
      });
    }

    localStorage.setItem("cart", JSON.stringify(currentCart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  return (
    <div className="product-card" id={id}>
      <div className="image-container">
        {discont_price && (
          <span className="discount-percent">-{discountPercent}%</span>
        )}
        <Link to={`/product/${id}`}>
          <img
            className="product-image"
            src={`http://localhost:3333/${image}`}
            alt={title}
          />
        </Link>
        <button className="product-button" onClick={addToCart}>
          Add to cart
        </button>
      </div>
      <Link to={`/product/${id}`}>
        <div className="product-card-bottom">
          <p className="product-title">
            {title.length > 23 ? title.slice(0, 23) + "..." : title}
          </p>
          <div className="product-prices">
            {discont_price ? (
              <>
                <span className="discont-price">${discont_price}</span>
                <span className="price">${price}</span>
              </>
            ) : (
              <span className="discont-price">${price}</span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}
