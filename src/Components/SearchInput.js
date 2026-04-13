import { useState, useEffect } from "react";

function SearchInput({ setSearchProduct, filteredProducts }) {
  const [inputValue, setInputValue] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchProduct(inputValue);
    }, 300);

    return () => clearTimeout(timer);
  }, [inputValue]);
  const handleSearch = () => {
    console.log(inputValue);
    setSearchProduct(inputValue);
    setShowSuggestions(false);
  };
  return (
    <div style={{ padding: "20px", position: "relative" }}>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => {
          setInputValue(e.target.value);
          setShowSuggestions(true); // show on type
        }}
        placeholder="Search products..."
        onBlur={
          () => setShowSuggestions(false) // hide on click outside
        }
        onKeyDown={(e) => {
          if (e.key === "Enter") handleSearch(); // ← submit on Enter!
        }}
        style={{
          padding: "8px",
          width: "300px",
          borderRadius: "4px",
          border: "1px solid #ccc",
        }}
      />
      <button
        onClick={handleSearch}
        style={{
          padding: "8px 16px",
          marginLeft: "8px",
          backgroundColor: "#333",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Search
      </button>

      {/* Suggestions — using filteredProducts directly! */}
      {inputValue && showSuggestions && filteredProducts.length > 0 && (
        <ul
          style={{
            position: "absolute",
            top: "50px",
            left: "20px",
            width: "300px",
            backgroundColor: "white",
            border: "1px solid #ccc",
            borderRadius: "4px",
            listStyle: "none",
            padding: "0",
            margin: "0",
            zIndex: 10,
          }}
        >
          {filteredProducts.map((product) => (
            <li
              key={product.id}
              onMouseDown={(e) => {
                e.preventDefault(); // ← prevents onBlur firing!
                setInputValue(product.product_name); // ← autopopulates!
                setSearchProduct(product.product_name);
                setShowSuggestions(false);
              }}
              style={{
                padding: "8px",
                cursor: "pointer",
                borderBottom: "1px solid #eee",
              }}
            >
              {product.product_name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SearchInput;
