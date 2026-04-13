import CartDetails from "./CartDetails";
import TotalPrice from "./TotalPrice";

function CartListing({ productList, removeProduct, increaseQty, decreaseQty }) {
  // Filter only cart items
  const cartProducts = productList.filter((p) => p.added_to_cart === true);

  // Empty cart state
  if (cartProducts.length === 0) {
    return (
      <p style={{ textAlign: "center", color: "#666" }}>
        Your cart is empty! 🛒
      </p>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
      }}
    >
      {cartProducts.map((product) => (
        <CartDetails
          key={product.id}
          product={product}
          removeProduct={removeProduct}
          increaseQty={increaseQty}
          decreaseQty={decreaseQty}
        />
      ))}
      <TotalPrice productList={productList} />
    </div>
  );
}

export default CartListing;
