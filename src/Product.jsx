import ProductArtwork from "./ProductArtwork";
import { formatINR } from "./products";
import "./Product.css";

function Product({
  id,
  title,
  brand,
  category,
  price,
  mrp,
  rating,
  reviews,
  lowStock,
  accent = "violet",
  icon = "mobile",
  features = [],
  specs = [],
  quantity = 0,
  onAddToCart,
  onUpdateQty,
  onQuickView,
}) {
  const discount = mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;

  return (
    <article className={`product-card product-card--${accent}`}>
      <div className="product-card__media">
        <div className="product-card__badges">
          <span className="pill pill--category">{category}</span>
          {discount > 0 && <span className="pill pill--discount">{discount}% OFF</span>}
        </div>
        <button
          type="button"
          className="product-card__art-btn"
          onClick={() => onQuickView(id)}
          aria-label={`Quick view ${title}`}
        >
          <div className="product-card__art">
            <ProductArtwork type={icon} />
          </div>
        </button>
        <span className={`stock-dot${lowStock ? " is-low" : ""}`}>
          <i aria-hidden="true" />
          {lowStock ? "Few left" : "In stock"}
        </span>
      </div>

      <div className="product-card__body">
        <div className="product-card__meta">
          <span className="product-card__brand">{brand}</span>
          <span className="product-card__rating" aria-label={`Rated ${rating} out of 5`}>
            ★ {rating.toFixed(1)} <span>({reviews.toLocaleString("en-IN")})</span>
          </span>
        </div>

        <h2 className="product-card__title">{title}</h2>

        <div className="product-card__pricing">
          <strong>{formatINR(price)}</strong>
          {mrp > price && <span className="product-card__mrp">{formatINR(mrp)}</span>}
        </div>

        {features.length > 0 && (
          <ul className="feature-chips" aria-label="Highlights">
            {features.map((feature, index) => (
              <li key={`${id}-feat-${index}`}>{feature}</li>
            ))}
          </ul>
        )}

        {specs.length > 0 && (
          <ul className="spec-list" aria-label="Key specifications">
            {specs.map((spec, index) => (
              <li key={`${id}-spec-${index}`}>{spec}</li>
            ))}
          </ul>
        )}
      </div>

      <div className="product-card__footer">
        {quantity > 0 ? (
          <div className="qty-stepper" aria-label={`${title} quantity in cart`}>
            <button type="button" onClick={() => onUpdateQty(id, quantity - 1)} aria-label="Decrease quantity">
              −
            </button>
            <span>{quantity}</span>
            <button type="button" onClick={() => onUpdateQty(id, quantity + 1)} aria-label="Increase quantity">
              +
            </button>
          </div>
        ) : (
          <button type="button" className="btn btn--primary" onClick={() => onAddToCart(id)}>
            Add to Cart
          </button>
        )}

        <button type="button" className="btn btn--ghost" onClick={() => onQuickView(id)}>
          Inspect Props
        </button>
      </div>
    </article>
  );
}

export default Product;
