import QuantityComponent from "../Common/QuantityComponent";

function CartDetails({ product, removeProduct, increaseQty, decreaseQty }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "16px",
        display: "flex",
        gap: "16px",
        alignItems: "flex-start",
        backgroundColor: "white",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      }}
    >
      {/* Image */}
      <img
        src={product.image}
        alt={product.product_name}
        style={{
          width: "80px",
          height: "80px",
          objectFit: "cover",
          borderRadius: "4px",
        }}
      />

      {/* Product Info */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: "6px",
        }}
      >
        {/* Product Name */}
        <h4 style={{ margin: 0 }}>{product.product_name}</h4>

        {/* Description */}
        <p
          style={{
            margin: 0,
            color: "#666",
            fontSize: "13px",
          }}
        >
          {product.product_desc}
        </p>

        {/* Price */}
        <p
          style={{
            margin: 0,
            fontWeight: "bold",
            fontSize: "16px",
          }}
        >
          ${product.price}
        </p>

        {/* Quantity Component */}
        <QuantityComponent
          product={product}
          increaseQty={increaseQty}
          decreaseQty={decreaseQty}
        />

        {/* Item Total */}
        <p
          style={{
            margin: 0,
            color: "green",
            fontWeight: "bold",
          }}
        >
          Item Total: ${(product.price * product.qty).toFixed(2)}
        </p>
      </div>

      {/* Remove Button */}
      <button
        onClick={() => removeProduct(product.id)}
        style={{
          padding: "6px 10px",
          backgroundColor: "red",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          alignSelf: "flex-start",
        }}
      >
        ✕
      </button>
    </div>
  );
}

export default CartDetails;
