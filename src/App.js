import "./styles.css";
import { useState, useEffect, lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import mockProducts from "./Components/mockData";
import Header from "./Components/Header";
import SearchInput from "./Components/SearchInput";
import ListingProducts from "./Components/ListProducts/ListingProducts";
const CartListing = lazy(() => import("./Components/CartDetails/CartListing"));
function App() {
  const [productList, setProductList] = useState([]);
  const [searchProduct, setSearchProduct] = useState("");

  // Filtered products based on search
  const filteredProducts = productList.filter((product) =>
    product.product_name.toLowerCase().includes(searchProduct.toLowerCase())
  );
  const displayProducts = searchProduct
    ? productList.filter((p) =>
        p.product_name.toLowerCase().includes(searchProduct.toLowerCase())
      )
    : productList;
  console.log(filteredProducts);
  // Simulate API call
  useEffect(() => {
    setProductList(mockProducts);
  }, []);

  // Add product to cart
  const addProduct = (id) => {
    setProductList((prev) =>
      prev.map((product) =>
        product.id === id
          ? { ...product, added_to_cart: true, qty: 1 }
          : product
      )
    );
  };

  // Remove product from cart
  const removeProduct = (id) => {
    setProductList((prev) =>
      prev.map((product) =>
        product.id === id
          ? { ...product, added_to_cart: false, qty: 0 }
          : product
      )
    );
  };
  const increaseQty = (id) => {
    setProductList((prev) =>
      prev.map((product) =>
        product.id === id ? { ...product, qty: product.qty + 1 } : product
      )
    );
  };

  const decreaseQty = (id) => {
    setProductList((prev) =>
      prev.map((product) =>
        product.id === id
          ? product.qty === 1
            ? { ...product, qty: 0, added_to_cart: false }
            : { ...product, qty: product.qty - 1 }
          : product
      )
    );
  };
  return (
    <div>
      <BrowserRouter>
        <Header productList={productList} />
        <SearchInput
          setSearchProduct={setSearchProduct}
          filteredProducts={displayProducts}
        />
        <Routes>
          {/* Home — product listing */}
          <Route
            path="/"
            element={
              <ListingProducts
                displayProducts={displayProducts}
                addProduct={addProduct}
                removeProduct={removeProduct}
              />
            }
          />

          {/* Cart page */}
          <Route
            path="/cart"
            element={
              <Suspense fallback={<p>Loading cart...</p>}>
                <CartListing
                  productList={productList}
                  removeProduct={removeProduct}
                  increaseQty={increaseQty}
                  decreaseQty={decreaseQty}
                />
              </Suspense>
            }
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
