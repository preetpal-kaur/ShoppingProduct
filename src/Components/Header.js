import { Link } from "react-router-dom";

function Header({ productList }) {
  const cartCount = productList.filter(
    (product) => product.added_to_cart === true
  ).length;

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        backgroundColor: "#333",
        color: "white",
      }}
    >
      <h1>
        {/* Home link */}
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>
          🛍️ Shop
        </Link>
      </h1>

      {/* Cart Link */}
      <Link
        to="/cart"
        style={{
          position: "relative",
          color: "white",
          fontSize: "24px",
          textDecoration: "none",
        }}
      >
        🛒
        {cartCount > 0 && (
          <span
            style={{
              position: "absolute",
              top: "-8px",
              right: "-8px",
              backgroundColor: "red",
              color: "white",
              borderRadius: "50%",
              padding: "2px 6px",
              fontSize: "12px",
              fontWeight: "bold",
            }}
          >
            {cartCount}
          </span>
        )}
      </Link>
    </header>
  );
}

export default Header;
