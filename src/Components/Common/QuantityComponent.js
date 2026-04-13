function QuantityComponent({ product, increaseQty, decreaseQty }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
      }}
    >
      {/* Decrease Button */}
      <button
        onClick={() => decreaseQty(product.id)}
        disabled={product.qty <= 0}
        style={{
          width: "32px",
          height: "32px",
          backgroundColor: product.qty <= 0 ? "lightgray" : "#333",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: product.qty <= 0 ? "not-allowed" : "pointer",
          fontSize: "18px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        -
      </button>

      {/* Quantity Input */}
      <input
        type="number"
        value={product.qty}
        min="0"
        readOnly
        style={{
          width: "50px",
          height: "32px",
          textAlign: "center",
          border: "1px solid #ccc",
          borderRadius: "4px",
          fontSize: "16px",
          fontWeight: "bold",
        }}
      />

      {/* Increase Button */}
      <button
        onClick={() => increaseQty(product.id)}
        style={{
          width: "32px",
          height: "32px",
          backgroundColor: "#333",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          fontSize: "18px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        +
      </button>
    </div>
  );
}

export default QuantityComponent;
