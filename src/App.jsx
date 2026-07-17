import { useState, useEffect } from "react";
import products from "./data/products";
import ProductCard from "./components/ProductCard";
import Cart from "./components/Cart";
import ConfirmModal from "./components/ConfirmModal";
import "./App.css";

function App() {
  // Load cart from localStorage when the app starts
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Save cart whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Add item to cart
  const addToCart = (product) => {
    const existingItem = cart.find(
      (item) => item.name === product.name
    );

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.name === product.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          ...product,
          quantity: 1,
        },
      ]);
    }
  };

  // Increase quantity
  const increaseQuantity = (name) => {
    setCart(
      cart.map((item) =>
        item.name === name
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease quantity
  const decreaseQuantity = (name) => {
    setCart(
      cart
        .map((item) =>
          item.name === name
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove an item
  const removeFromCart = (name) => {
    setCart(
      cart.filter((item) => item.name !== name)
    );
  };

  // Calculate total
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Open modal
  const openModal = () => {
    if (cart.length > 0) {
      setIsModalOpen(true);
    }
  };

  // Close modal
  const closeModal = () => {
    setIsModalOpen(false);
  };

  // Start a new order
  const startNewOrder = () => {
    setCart([]);
    setIsModalOpen(false);
    localStorage.removeItem("cart");
  };

  return (
    <div className="container">
      <div className="layout">

        <div>
          <h1 className="title">Desserts</h1>

          <div className="products-grid">
            {products.map((product, index) => (
              <ProductCard
                key={index}
                product={product}
                cart={cart}
                addToCart={addToCart}
                increaseQuantity={increaseQuantity}
                decreaseQuantity={decreaseQuantity}
              />
            ))}
          </div>
        </div>

        <Cart
          cart={cart}
          removeFromCart={removeFromCart}
          openModal={openModal}
        />

      </div>

      {isModalOpen && (
        <ConfirmModal
          cart={cart}
          total={total}
          startNewOrder={startNewOrder}
          closeModal={closeModal}
        />
      )}
    </div>
  );
}

export default App;