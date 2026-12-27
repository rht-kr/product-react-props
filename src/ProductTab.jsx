import { useMemo, useState } from "react";
import Product from "./Product";
import ProductArtwork from "./ProductArtwork";
import { CATEGORIES, INITIAL_PRODUCTS, formatINR } from "./products";

const EMPTY_FORM = {
  title: "",
  brand: "",
  category: "Mobile",
  price: "",
  mrp: "",
  features: "",
  specs: "",
};

function ProductTab() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [category, setCategory] = useState("All");
  const [brand, setBrand] = useState("All");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);
  const [inspectId, setInspectId] = useState(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((current) => (current === msg ? "" : current));
    }, 2100);
  };

  const availableBrands = useMemo(() => {
    const scope = category === "All" ? products : products.filter((p) => p.category === category);
    return ["All", ...Array.from(new Set(scope.map((p) => p.brand))).sort()];
  }, [products, category]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((item) => {
      const matchCategory = category === "All" || item.category === category;
      const matchBrand = brand === "All" || item.brand === brand;
      if (!matchCategory || !matchBrand) return false;
      if (!q) return true;
      const haystack = [item.title, item.brand, item.category, ...item.features, ...item.specs]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    const sorted = [...list];
    if (sortBy === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sortBy === "rating") sorted.sort((a, b) => b.rating - a.rating);
    if (sortBy === "discount") {
      sorted.sort((a, b) => (b.mrp - b.price) / b.mrp - (a.mrp - a.price) / a.mrp);
    }
    return sorted;
  }, [products, category, brand, query, sortBy]);

  const cartItems = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const product = products.find((p) => p.id === id);
        return product ? { product, qty } : null;
      })
      .filter(Boolean);
  }, [cart, products]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const cartSubtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  const cartSavings = cartItems.reduce(
    (sum, item) => sum + Math.max(0, item.product.mrp - item.product.price) * item.qty,
    0
  );

  const inspectedProduct = products.find((p) => p.id === inspectId) || null;

  const handleAddToCart = (id) => {
    const product = products.find((p) => p.id === id);
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    if (product) showToast(`Added ${product.title} to cart`);
  };

  const handleUpdateQty = (id, qty) => {
    setCart((prev) => {
      if (qty <= 0) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: qty };
    });
  };

  const handleCreateProduct = (event) => {
    event.preventDefault();
    const price = Number(form.price);
    const mrp = Number(form.mrp) || price;
    if (!form.title.trim() || !price || price <= 0) return;

    const iconMap = {
      Mobile: "mobile",
      Laptop: "laptop",
      Tablet: "tablet",
      Computer: "computer",
      Audio: "audio",
      Wearables: "watch",
    };

    const accentMap = {
      Mobile: "violet",
      Laptop: "cyan",
      Tablet: "pink",
      Computer: "amber",
      Audio: "emerald",
      Wearables: "blue",
    };

    const features = form.features
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const specs = form.specs
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const newProduct = {
      id: `custom-${Date.now()}`,
      title: form.title.trim(),
      brand: form.brand.trim() || "Custom",
      category: form.category,
      price,
      mrp: Math.max(price, mrp),
      rating: 4.8,
      reviews: 1,
      inStock: true,
      lowStock: false,
      accent: accentMap[form.category] || "violet",
      icon: iconMap[form.category] || "mobile",
      features: features.length ? features : ["Custom Prop", "Array Mapped", "React 19"],
      specs: specs.length ? specs : ["Passed directly via React array props"],
    };

    setProducts((prev) => [newProduct, ...prev]);
    setCategory("All");
    setBrand("All");
    setForm(EMPTY_FORM);
    setAddModalOpen(false);
    showToast(`Added "${newProduct.title}" via props!`);
  };

  return (
    <div className="store-shell">
      <div className="ambient-glow" aria-hidden="true">
        <span className="glow glow--violet" />
        <span className="glow glow--cyan" />
      </div>

      <header className="hero-bar">
        <div className="hero-bar__brand">
          <div className="logo-badge" aria-hidden="true">
            PR
          </div>
          <div>
            <span className="hero-kicker">REACT 19 · ARRAY PROPS DEMO</span>
            <h1>
              TechGear <span>Props Store</span>
            </h1>
            <p className="hero-sub">
              Reusable <code>&lt;Product /&gt;</code> cards driven by dynamic JavaScript array props, live filters,
              cart state, and a live Props Inspector.
            </p>
          </div>
        </div>

        <div className="hero-bar__actions">
          <button type="button" className="btn btn--secondary" onClick={() => setAddModalOpen(true)}>
            + Add Product
          </button>
          <button type="button" className="btn btn--primary cart-trigger" onClick={() => setCartOpen(true)}>
            <span>Cart</span>
            <span className="cart-badge">{cartCount}</span>
          </button>
        </div>
      </header>

      <section className="toolbar" aria-label="Filter and sort products">
        <div className="search-wrap">
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, brands, or feature props…"
            aria-label="Search products"
          />
        </div>

        <label className="sort-wrap">
          <span>Brand</span>
          <select value={brand} onChange={(e) => setBrand(e.target.value)} aria-label="Filter by brand">
            {availableBrands.map((item) => (
              <option key={item} value={item}>
                {item === "All" ? "All Brands" : item}
              </option>
            ))}
          </select>
        </label>

        <label className="sort-wrap">
          <span>Sort</span>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
            <option value="rating">Top Rated</option>
            <option value="discount">Biggest Discount</option>
          </select>
        </label>
      </section>

      <div className="category-row" role="tablist" aria-label="Product categories">
        {CATEGORIES.map((cat) => {
          const count = cat === "All" ? products.length : products.filter((p) => p.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={category === cat}
              className={`chip${category === cat ? " is-active" : ""}`}
              onClick={() => {
                setCategory(cat);
                setBrand("All");
              }}
            >
              {cat} <span className="chip-count">{count}</span>
            </button>
          );
        })}
        <span className="result-count">
          Showing <strong>{filteredProducts.length}</strong> of {products.length} products
        </span>
      </div>

      <main className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <Product
              key={item.id}
              {...item}
              quantity={cart[item.id] || 0}
              onAddToCart={handleAddToCart}
              onUpdateQty={handleUpdateQty}
              onQuickView={setInspectId}
            />
          ))
        ) : (
          <div className="empty-state">
            <h2>No products matched</h2>
            <p>Try clearing your search or switching back to All categories.</p>
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => {
                setQuery("");
                setCategory("All");
                setBrand("All");
              }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </main>

      <footer className="store-footer">
        <p>
          Built with React 19 &amp; Vite by{" "}
          <a href="https://professional-portfolio-one-mauve.vercel.app" target="_blank" rel="noreferrer">
            Rohit Kumar
          </a>
        </p>
        <p>
          <a href="https://github.com/rht-kr/product-react-props" target="_blank" rel="noreferrer">
            View Source on GitHub
          </a>
        </p>
      </footer>

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}

      {/* Props Inspector Modal */}
      {inspectedProduct && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={() => setInspectId(null)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <span className="hero-kicker">LIVE PROPS INSPECTOR</span>
                <h2>{inspectedProduct.title}</h2>
              </div>
              <button type="button" className="icon-close" onClick={() => setInspectId(null)} aria-label="Close">
                ×
              </button>
            </div>

            <div className="inspector-hero">
              <div className={`inspector-art product-card--${inspectedProduct.accent}`}>
                <ProductArtwork type={inspectedProduct.icon} />
              </div>
              <div>
                <p className="inspector-brand">
                  {inspectedProduct.brand} · {inspectedProduct.category}
                </p>
                <p className="inspector-price">
                  {formatINR(inspectedProduct.price)}{" "}
                  {inspectedProduct.mrp > inspectedProduct.price && (
                    <span>{formatINR(inspectedProduct.mrp)}</span>
                  )}
                </p>
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => {
                    handleAddToCart(inspectedProduct.id);
                    setInspectId(null);
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </div>

            <p className="inspector-note">
              Exact props object passed into <code>&lt;Product &#123;...item&#125; /&gt;</code>:
            </p>
            <pre className="code-block">
              <code>
                {JSON.stringify(
                  {
                    title: inspectedProduct.title,
                    brand: inspectedProduct.brand,
                    category: inspectedProduct.category,
                    price: inspectedProduct.price,
                    mrp: inspectedProduct.mrp,
                    rating: inspectedProduct.rating,
                    features: inspectedProduct.features,
                    specs: inspectedProduct.specs,
                  },
                  null,
                  2
                )}
              </code>
            </pre>
          </div>
        </div>
      )}

      {/* Add Custom Product Modal */}
      {addModalOpen && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={() => setAddModalOpen(false)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <span className="hero-kicker">TEST ARRAY PROPS LIVE</span>
                <h2>Add Custom Product</h2>
              </div>
              <button type="button" className="icon-close" onClick={() => setAddModalOpen(false)} aria-label="Close">
                ×
              </button>
            </div>

            <form className="product-form" onSubmit={handleCreateProduct}>
              <label>
                Product Title *
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Pixel Buds Pro 2"
                />
              </label>

              <div className="form-row">
                <label>
                  Brand
                  <input
                    value={form.brand}
                    onChange={(e) => setForm({ ...form, brand: e.target.value })}
                    placeholder="e.g. SonicWave"
                  />
                </label>
                <label>
                  Category
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                  >
                    {CATEGORIES.filter((c) => c !== "All").map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="form-row">
                <label>
                  Price (₹) *
                  <input
                    required
                    type="number"
                    min="1"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    placeholder="14999"
                  />
                </label>
                <label>
                  MRP (₹)
                  <input
                    type="number"
                    min="1"
                    value={form.mrp}
                    onChange={(e) => setForm({ ...form, mrp: e.target.value })}
                    placeholder="18999"
                  />
                </label>
              </div>

              <label>
                Highlights Array (comma-separated)
                <input
                  value={form.features}
                  onChange={(e) => setForm({ ...form, features: e.target.value })}
                  placeholder="Fast Charge, AMOLED, 5G"
                />
              </label>

              <label>
                Specs Array (comma-separated)
                <input
                  value={form.specs}
                  onChange={(e) => setForm({ ...form, specs: e.target.value })}
                  placeholder="USB-C charging, IP68 water resistant"
                />
              </label>

              <div className="form-actions">
                <button type="button" className="btn btn--secondary" onClick={() => setAddModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn--primary">
                  Render Product Card
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Slide-over Cart Drawer */}
      {cartOpen && (
        <div className="drawer-backdrop" role="dialog" aria-modal="true" onClick={() => setCartOpen(false)}>
          <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <span className="hero-kicker">YOUR CART</span>
                <h2>{cartCount} {cartCount === 1 ? "Item" : "Items"}</h2>
              </div>
              <button type="button" className="icon-close" onClick={() => setCartOpen(false)} aria-label="Close cart">
                ×
              </button>
            </div>

            {cartItems.length === 0 ? (
              <div className="cart-empty">
                <p>Your cart is empty. Add any product card to test cart state.</p>
              </div>
            ) : (
              <>
                <ul className="cart-list">
                  {cartItems.map(({ product, qty }) => (
                    <li key={product.id} className="cart-item">
                      <div className="cart-item__info">
                        <strong>{product.title}</strong>
                        <span>{formatINR(product.price)} each</span>
                      </div>
                      <div className="qty-stepper qty-stepper--sm">
                        <button type="button" onClick={() => handleUpdateQty(product.id, qty - 1)} aria-label="Decrease">
                          −
                        </button>
                        <span>{qty}</span>
                        <button type="button" onClick={() => handleUpdateQty(product.id, qty + 1)} aria-label="Increase">
                          +
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="cart-summary">
                  <div>
                    <span>Subtotal</span>
                    <strong>{formatINR(cartSubtotal)}</strong>
                  </div>
                  {cartSavings > 0 && (
                    <div className="cart-savings">
                      <span>You save</span>
                      <strong>{formatINR(cartSavings)}</strong>
                    </div>
                  )}
                  <div className="cart-actions">
                    <button
                      type="button"
                      className="btn btn--secondary"
                      onClick={() => {
                        setCart({});
                        showToast("Cart cleared");
                      }}
                    >
                      Clear
                    </button>
                    <button
                      type="button"
                      className="btn btn--primary"
                      onClick={() => {
                        setCart({});
                        setCartOpen(false);
                        showToast("Demo order placed!");
                      }}
                    >
                      Checkout Demo
                    </button>
                  </div>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}

export default ProductTab;
