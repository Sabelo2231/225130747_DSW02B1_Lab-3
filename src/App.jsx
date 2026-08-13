import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  const handleSearch = (e) => {
    const value = e.target.value;

    setSearchQuery(value);

    const filtered = products.filter((product) =>
      product.title.toLowerCase().includes(value.toLowerCase()),
    );

    setFilteredProducts(filtered);
  };

  return (
    <div className="container">
      <h1>Product Catalog</h1>

      <input
        type="text"
        placeholder="Search products..."
        value={searchQuery}
        onChange={handleSearch}
      />

      {loading && <p>Loading...</p>}

      {error && <p>Failed to load products.</p>}

      {!loading && !error && filteredProducts.length === 0 && (
        <p>No products found.</p>
      )}

      {!loading && !error && filteredProducts.length > 0 && (
        <div className="product-list">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.title} />

              <h3>{product.title}</h3>

              <p className="price">R {product.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
