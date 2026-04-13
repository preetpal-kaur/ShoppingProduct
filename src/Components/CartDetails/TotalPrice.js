import { useState, useEffect } from "react";

function TotalPrice({ productList }) {
  const [subtotal, setSubtotal] = useState(0);
  const [total, setTotal] = useState(0);

  const GST = 0.1; // 10%

  // Calculate subtotal when qty changes
  useEffect(() => {
    const cartProducts = productList.filter((p) => p.added_to_cart === true);
    const calculatedSubtotal = cartProducts.reduce(
      (acc, product) => acc + product.price * product.qty,
      0
    );
    setSubtotal(calculatedSubtotal);
  }, [productList]); // ← runs when qty changes!

  // Calculate total when subtotal changes
  useEffect(() => {
    const gstAmount = subtotal * GST;
    setTotal(subtotal + gstAmount);
  }, [subtotal]); // ← runs when subtotal changes!

  return (
    <div
      style={{
        marginTop: "24px",
        padding: "16px",
        border: "1px solid #ccc",
        borderRadius: "8px",
        backgroundColor: "#f9f9f9",
      }}
    >
      {/* Subtotal */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "8px",
        }}
      >
        <span style={{ fontSize: "16px" }}>Subtotal:</span>
        <span style={{ fontSize: "16px", fontWeight: "bold" }}>
          ${subtotal.toFixed(2)}
        </span>
      </div>

      {/* GST */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "8px",
          color: "#666",
        }}
      >
        <span style={{ fontSize: "14px" }}>GST (10%):</span>
        <span style={{ fontSize: "14px" }}>${(subtotal * GST).toFixed(2)}</span>
      </div>

      {/* Divider */}
      <hr style={{ margin: "12px 0" }} />

      {/* Total */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <span
          style={{
            fontSize: "18px",
            fontWeight: "bold",
          }}
        >
          Total:
        </span>
        <span
          style={{
            fontSize: "18px",
            fontWeight: "bold",
            color: "green",
          }}
        >
          ${total.toFixed(2)}
        </span>
      </div>

      {/* Checkout Button */}
      <button
        style={{
          width: "100%",
          padding: "12px",
          marginTop: "16px",
          backgroundColor: "#333",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          fontSize: "16px",
          fontWeight: "bold",
        }}
      >
        Proceed to Checkout →
      </button>
    </div>
  );
}

export default TotalPrice;
