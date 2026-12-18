import React, { useState } from "react";
import './App.css';
import { Link } from "react-router";
import  {
  Home, Grid2X2, Gift, Info, Phone, Tag, Search,
  UserCircle, ShoppingCart, Truck, ShieldCheck,
  Headset, Pill, Leaf, Baby, HeartPulse, Syringe,
  Star, ArrowRight, Plus, Minus, Trash2, Cross
} from "lucide-react";

import "./App.css";

const products = [
  {
    id: 1,
    name: "Paracetamol Tablet",
    price: 120,
    oldPrice: 135,
    discount: "-10%",
    rating: "4.8",
    reviews: "1.2k reviews",
    category: "Pain Relief",
    type: "box",
    color: "blue"
  },
  {
    id: 2,
    name: "Vitamin C Capsule",
    price: 180,
    oldPrice: 210,
    discount: "-15%",
    rating: "4.7",
    reviews: "980 reviews",
    category: "Vitamins",
    type: "bottle",
    color: "orange"
  },
  {
    id: 3,
    name: "Amoxicillin Capsule",
    price: 250,
    oldPrice: 280,
    discount: "-12%",
    rating: "4.8",
    reviews: "720 reviews",
    category: "Antibiotics",
    type: "box",
    color: "red"
  },
  {
    id: 4,
    name: "Ibuprofen Tablet",
    price: 150,
    oldPrice: 165,
    discount: "-8%",
    rating: "4.7",
    reviews: "600 reviews",
    category: "Pain Relief",
    type: "box",
    color: "red"
  }
];

const categories = [
  { name: "Pain Relief", icon: Pill, color: "blue" },
  { name: "Vitamins", icon: Leaf, color: "green" },
  { name: "Antibiotics", icon: ShieldCheck, color: "blue" },
  { name: "Baby Care", icon: Baby, color: "red" },
  { name: "Skin Care", icon: Cross, color: "blue" },
  { name: "Health Care", icon: HeartPulse, color: "blue" },
  { name: "First Aid", icon: Cross, color: "red" },
  { name: "Injectables", icon: Syringe, color: "blue" }
];

function ProductVisual({ product }) {
  return (
    <div className="product-visual">
      {product.type === "bottle" ? (
        <div className="medicine-bottle">
          <div className="bottle-cap"></div>
          <div className="bottle-label">
            <b>Vitamin C</b>
            <small>1000 mg</small>
          </div>
        </div>
      ) : (
        <div className={`medicine-box ${product.color}`}>
          <small>MEDCARE</small>
          <strong>{product.name.split(" ")[0]}</strong>
          <span>{product.name.includes("Amoxicillin") ? "250 mg" : "Tablets"}</span>
          <div className="box-stripe"></div>
        </div>
      )}
    </div>
  );
}

function Dashboard() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activePage, setActivePage] = useState("Home");

  const addToCart = (product) => {
    setCart((previous) => {
      const found = previous.find((item) => item.id === product.id);

      if (found) {
        return previous.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previous, { ...product, quantity: 1 }];
    });
  };

  const changeQuantity = (id, amount) => {
    setCart((previous) =>
      previous
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((previous) => previous.filter((item) => item.id !== id));
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      activeCategory === "All" ||
      product.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app">

      {/* HEADER */}

      <header className="header">
        <div className="logo">
          <div className="logo-icon">
            <Pill size={43} strokeWidth={2.5} />
            <span>+</span>
          </div>

          <div>
            <h2>MedCare</h2>
            <p>Pharmacy</p>
          </div>
        </div>

        <nav className="navigation">
          {[
            { name: "Home", icon: Home },
            { name: "Products", icon: Grid2X2 },
            { name: "Categories", icon: Gift },
            { name: "About", icon: Info },
            { name: "Contact", icon: Phone },
            { name: "Offers", icon: Tag }
          ].map(({ name, icon: Icon }) => (
            <button
              key={name}
              className={`nav-link ${activePage === name ? "active" : ""}`}
              onClick={() => {
                setActivePage(name);
                if (name === "Home") setActiveCategory("All");
                if (name === "Products") setActiveCategory("All");
              }}
            >
              <Icon size={17} />
              {name}
            </button>
          ))}
        </nav>

        <div className="header-search">
          <Search size={22} />
          <input
            type="text"
            placeholder="Search medicines..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button
          className="header-cart"
          onClick={() => document.getElementById("cart")?.scrollIntoView({
            behavior: "smooth"
          })}
        >
          <ShoppingCart size={30} />
          <span>{cartCount}</span>
        </button>

        
<div className="auth-buttons">
  <Link to="/login" className="login-btn">
    Login
  </Link>

  <Link to="/register" className="register-btn">
    Register
  </Link>
</div>

      </header>

      <main className="main-content">

        {/* HERO BANNER */}

        <section className="hero">
          <div className="hero-content">
            <div className="health-tag">
              <ShieldCheck size={19} />
              Your Health Our Priority
            </div>

            <h1>
              Stay Healthy, <span>Live Better</span>
            </h1>

            <p>Get quality medicines at the best prices.</p>

            <button
              className="primary-btn"
              onClick={() => {
                setActivePage("Products");
                setActiveCategory("All");
                document.getElementById("products")?.scrollIntoView({
                  behavior: "smooth"
                });
              }}
            >
              Shop Now <ArrowRight size={19} />
            </button>
          </div>

          <div className="hero-medicines">
            <div className="leaf-decoration">🌿</div>
            <div className="hero-bottle">
              <div className="hero-cap"></div>
              <div className="hero-cross">+</div>
            </div>
            <div className="hero-pill">💊</div>
            <div className="hero-pill second">💊</div>
          </div>

          <div className="hero-benefits">
            <div><Truck /> <b>Fast Delivery</b></div>
            <div><ShieldCheck /> <b>100% Genuine</b></div>
            <div><Headset /> <b>24/7 Support</b></div>
          </div>
        </section>

        {/* CATEGORIES */}

        <section className="categories">
          {categories.map(({ name, icon: Icon, color }) => (
            <button
              className={`category-item ${activeCategory === name ? "selected" : ""}`}
              key={name}
              onClick={() => {
                setActiveCategory(name);
                document.getElementById("products")?.scrollIntoView({
                  behavior: "smooth"
                });
              }}
            >
              <div className={`category-icon ${color}`}>
                <Icon size={29} />
              </div>
              <span>{name}</span>
            </button>
          ))}

          <button
            className="view-all"
            onClick={() => setActiveCategory("All")}
          >
            View All <ArrowRight size={18} />
          </button>
        </section>

        {/* MAIN GRID */}

        <section className="dashboard-grid">

          <div className="products-area" id="products">

            <div className="section-heading">
              <h2><Star size={27} fill="#0875ff" /> Featured Products</h2>
              <button onClick={() => setActiveCategory("All")}>
                View All Products <ArrowRight size={18} />
              </button>
            </div>

            <div className="products-grid">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <div className="product-card" key={product.id}>

                    <span className="discount">{product.discount}</span>

                    <ProductVisual product={product} />

                    <h3>{product.name}</h3>

                    <div className="price-row">
                      <strong>Rs. {product.price}</strong>
                      <del>Rs. {product.oldPrice}</del>
                    </div>

                    <div className="rating">
                      <Star size={15} fill="#ff9d00" color="#ff9d00" />
                      <b>{product.rating}</b>
                      <span>({product.reviews})</span>
                    </div>

                    <button
                      className="add-cart-btn"
                      onClick={() => addToCart(product)}
                    >
                      <ShoppingCart size={18} />
                      Add to Cart
                    </button>

                  </div>
                ))
              ) : (
                <div className="no-products">
                  No medicines found.
                </div>
              )}
            </div>

            {/* SERVICE BANNERS */}

            <div className="service-grid">
              <div className="service-card delivery">
                <div className="service-emoji">🛵</div>
                <div>
                  <h3>Free Home Delivery</h3>
                  <p>On orders above Rs. 1,000</p>
                </div>
                <ArrowRight />
              </div>

              <div className="service-card genuine">
                <ShieldCheck size={55} />
                <div>
                  <h3>100% Genuine Medicines</h3>
                  <p>Your Trust, Our Promise</p>
                </div>
                <ArrowRight />
              </div>

              <div className="service-card support">
                <Headset size={55} />
                <div>
                  <h3>24/7 Customer Support</h3>
                  <p>Always Here to Help</p>
                </div>
                <ArrowRight />
              </div>
            </div>

          </div>

          {/* RIGHT SIDE */}

          <aside className="right-sidebar">

            <div className="doctor-banner">
              <div className="doctor-text">
                <h2>Good Health</h2>
                <h2>Our Priority</h2>
                <p>Better Care. Healthier Life.</p>
                <button onClick={() => setActivePage("About")}>
                  Learn More <ArrowRight size={17} />
                </button>
              </div>

              <div className="doctor-image">
                👩🏻‍⚕️
              </div>
            </div>

            {/* CART */}

            <div className="cart-panel" id="cart">
              <div className="cart-heading">
                <h3><ShoppingCart color="#0875ff" /> Your Cart</h3>
                <span>{cartCount} items</span>
              </div>

              {cart.length === 0 ? (
                <div className="empty-cart">
                  <ShoppingCart size={35} />
                  <p>Your cart is empty</p>
                  <small>Add medicines to get started.</small>
                </div>
              ) : (
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <div className="cart-product-icon">
                        <Pill size={30} />
                      </div>

                      <div className="cart-product-info">
                        <b>{item.name}</b>
                        <strong>Rs. {item.price * item.quantity}</strong>
                      </div>

                      <div className="quantity-control">
                        <button onClick={() => changeQuantity(item.id, -1)}>
                          <Minus size={14} />
                        </button>
                        <span>{item.quantity}</span>
                        <button onClick={() => changeQuantity(item.id, 1)}>
                          <Plus size={14} />
                        </button>
                      </div>

                      <button
                        className="delete-btn"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="cart-total">
                <b>Total:</b>
                <strong>Rs. {total.toLocaleString("en-PK")}</strong>
              </div>

              <Link to="/login"
                className="checkout-btn"
                disabled={cart.length === 0}
                onClick={() => alert("Checkout page will be connected")}
              >
                Proceed to Checkout <ArrowRight size={18} />
              </Link>
            </div>

          </aside>
        </section>

      </main>
    </div>
  );
}




export default Dashboard;