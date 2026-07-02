import "./App.css";
import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const fetchProducts = async () => {
    try {
      const response = await axios.get("http://localhost:4001/products");
    setProducts(response.data.data);
    setLoading(false);
    setError(null);
  } catch (error) {
    console.error("Error fetching products:", error);
    setError(error.message);
    setLoading(false);
  }
};

  useEffect(() => {
    fetchProducts();
  }, []);

  const deleteProduct = async (id) => {
    const response = await axios.delete(`http://localhost:4001/products/${id}`);
    fetchProducts();
  };

  return (
    <div className="App">
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
      </div>
      <div className="product-list">
        {loading ? <p>Loading...</p> : error ? <p>Error: {error}</p> : products.map((product) => (
          <div key={product.id} className="product">
            <div className="product-preview">
              <img
                src={product.image}
                alt={product.name}
                width="350"
                height="350"
              />
            </div>
            <div className="product-detail">
              <h1>Product name: {product.name}</h1>
              <h2>Product price: {product.price}</h2>
              <p>Product description: {product.description}</p>
            </div>

            <button className="delete-button" onClick={() => deleteProduct(product.id)}>x</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
