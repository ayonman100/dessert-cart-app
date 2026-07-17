function ConfirmModal({
  cart,
  total,
  startNewOrder,
  closeModal,
}) {
  return (
    <div className="modal-overlay">
      <div className="modal">

        <h1>Order Confirmed</h1>

        <p>We hope you enjoy your food!</p>

        <div className="modal-items">

          {cart.map((item) => (
            <div
              className="modal-item"
              key={item.name}
            >
              <div className="modal-left">

                <img
                  src={item.image.thumbnail}
                  alt={item.name}
                />

                <div>
                  <h4>{item.name}</h4>

                  <p>
                    {item.quantity}x &nbsp;
                    @ ${item.price.toFixed(2)}
                  </p>
                </div>

              </div>

              <strong>
                $
                {(item.quantity * item.price).toFixed(2)}
              </strong>

            </div>
          ))}

          <div className="modal-total">
            <span>Order Total</span>
            <h2>${total.toFixed(2)}</h2>
          </div>

        </div>

        <button
          className="new-order-btn"
          onClick={() => {
            startNewOrder();
            closeModal();
          }}
        >
          Start New Order
        </button>

      </div>
    </div>
  );
}

export default ConfirmModal;