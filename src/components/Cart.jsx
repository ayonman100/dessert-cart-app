function Cart({
  cart,
  removeFromCart,
  openModal,
}) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart">
      <h2>Your Cart ({cart.length})</h2>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <img
            src="/assets/images/illustration-empty-cart.svg"
            alt="Empty Cart"
          />
          <p>Your added items will appear here.</p>
        </div>
      ) : (
        <>
          {cart.map((item) => (
            <div
              className="cart-item"
              key={item.name}
            >
              <div className="cart-top">
                <div>
                  <h4>{item.name}</h4>

                  <div className="cart-details">
                    <span className="quantity">
                      {item.quantity}x
                    </span>

                    <span className="unit-price">
                      @ ${item.price.toFixed(2)}
                    </span>

                    <span className="item-total">
                      $
                      {(item.quantity * item.price).toFixed(2)}
                    </span>
                  </div>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.name)}
                >
                  ×
                </button>
              </div>
            </div>
          ))}

          <div className="order-total">
            <span>Order Total</span>
            <h2>${total.toFixed(2)}</h2>
          </div>

          <div className="carbon-box">
            <p>
              🌱 This is a <strong>carbon-neutral</strong> delivery
            </p>
          </div>

          <button
            className="confirm-btn"
            onClick={openModal}
          >
            Confirm Order
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;