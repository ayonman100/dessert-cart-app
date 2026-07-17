import cartIcon from "../assets/images/icon-add-to-cart.svg";
import incrementIcon from "../assets/images/icon-increment-quantity.svg";
import decrementIcon from "../assets/images/icon-decrement-quantity.svg";

function ProductCard({
  product,
  cart,
  addToCart,
  increaseQuantity,
  decreaseQuantity,
}) {
  const cartItem = cart.find(
    (item) => item.name === product.name
  );

  return (
    <div className="product-card">
      <img
        src={product.image.desktop}
        alt={product.name}
        className={`product-image ${cartItem ? "active-image" : ""}`}
      />

      {!cartItem ? (
        <button
          className="add-btn"
          onClick={() => addToCart(product)}
        >
          <img src={cartIcon} alt="" />
          Add to Cart
        </button>
      ) : (
        <div className="quantity-btn">

          <button
            onClick={() =>
              decreaseQuantity(product.name)
            }
          >
            <img src={decrementIcon} alt="Decrease" />
          </button>

          <span>{cartItem.quantity}</span>

          <button
            onClick={() =>
              increaseQuantity(product.name)
            }
          >
            <img src={incrementIcon} alt="Increase" />
          </button>

        </div>
      )}

      <p className="category">
        {product.category}
      </p>

      <h3>{product.name}</h3>

      <p className="price">
        ${product.price.toFixed(2)}
      </p>
    </div>
  );
}

export default ProductCard;