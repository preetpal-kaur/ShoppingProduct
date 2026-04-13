import CardProduct from "./CardProduct";

function ListingProducts({ displayProducts, addProduct, removeProduct }) {
  if (displayProducts.length === 0) {
    return <p style={{ padding: "20px" }}>No products found!</p>;
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "20px",
        padding: "20px",
      }}
    >
      {displayProducts.map((product) => (
        <CardProduct
          key={product.id}
          product={product}
          removeProduct={removeProduct}
          addProduct={addProduct}
        />
      ))}
    </div>
  );
}

export default ListingProducts;
