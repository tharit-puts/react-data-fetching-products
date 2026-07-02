import "./App.css";
import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const response = await axios.get("http://localhost:4001/products");
      setProducts(response.data.data);
      setIsLoading(false);
    };

    fetchProducts();
  }, []);

  const handleDelete = async (productId) => {
    await axios.delete(`http://localhost:4001/products/${productId}`);
    setProducts(products.filter((product) => product.id !== productId));
  };

  return (
    <div className="App">
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
      </div>
      {isLoading ? (
        <div>Loading...</div>
      ) : (
      <div className="product-list">
        {products.map((product) => (
          <div className="product" key={product.id}>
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

            <button
              className="delete-button"
              onClick={() => handleDelete(product.id)}
            >
              x
            </button>
          </div>
        ))}
      </div>
      )}
    </div>
  );
}

export default App;
