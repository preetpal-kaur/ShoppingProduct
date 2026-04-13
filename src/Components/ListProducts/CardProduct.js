function CardProduct({ product, addProduct, removeProduct }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "16px",
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        backgroundColor: "white",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      }}
    >
      {/* Image */}
      <img
        src={product.image}
        alt={product.product_name}
        style={{
          width: "100%",
          height: "200px",
          objectFit: "cover",
          borderRadius: "4px",
        }}
      />

      {/* Product Name */}
      <h3 style={{ margin: 0 }}>{product.product_name}</h3>

      {/* Description */}
      <p
        style={{
          margin: 0,
          color: "#666",
          fontSize: "14px",
        }}
      >
        {product.product_desc}
      </p>

      {/* Price */}
      <p
        style={{
          margin: 0,
          fontWeight: "bold",
          fontSize: "18px",
          color: "#333",
        }}
      >
        ${product.price}
      </p>

      {/* Buttons */}
      {product.added_to_cart ? (
        <div
          style={{
            display: "flex",
            gap: "8px",
          }}
        >
          {/* Added confirmation */}
          <button
            disabled
            style={{
              flex: 1,
              padding: "10px",
              backgroundColor: "green",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "not-allowed",
            }}
          >
            Added ✓
          </button>

          {/* Remove button */}
          <button
            onClick={() => removeProduct(product.id)}
            style={{
              flex: 1,
              padding: "10px",
              backgroundColor: "red",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Remove ✕
          </button>
        </div>
      ) : (
        <button
          onClick={() => addProduct(product.id)}
          style={{
            padding: "10px",
            backgroundColor: "#333",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Add to Cart
        </button>
      )}
    </div>
  );
}

export default CardProduct;
