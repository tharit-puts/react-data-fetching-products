import "./App.css";
import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";

function App() {
  // ฟังก์ชันสำหรับดึงข้อมูลจาก API
  const getProduct = async () => {
    setIsLoading(true); // เริ่มโหลด
    setIsError(false); // รีเซ็ต error ก่อน fetch ใหม่

    try {
      const response = await axios.get("http://localhost:4001/products");
      setProducts(response.data.data);
    } catch (error) {
      setIsError(true); // request ไม่สำเร็จ → แสดง error
      console.error("Failed to fetch products:", error);
    } finally {
      setIsLoading(false); // โหลดเสร็จแล้ว (สำเร็จหรือ error)
    }
  };
  // ******************************************************

  // ตัวแปรสำหรับเก็บข้อมูลจาก API
  const [products, setProducts] = useState([]);
  // ******************************************************

  // ตัวแปรสำหรับการรอข้อมูลจาก API
  const [isLoading, setIsLoading] = useState(true); // เพิ่มตรงนี้
  // ตัวแปรสำหรับการแสดงข้อผิดพลาด
  const [isError, setIsError] = useState(false); // เพิ่มตรงนี้
  // ******************************************************

  // ฟังก์ชันสำหรับดึงข้อมูลจาก API เมื่อหน้านี้โหลด
  useEffect(() => {
    getProduct();
  }, []);
  // ******************************************************
  // ฟังก์ชันสำหรับลบข้อมูลจาก API
  const deleteProduct = async (id) => {
    try {
      await axios.delete(`http://localhost:4001/products/${id}`);
      // อัพเดพข้อมูลจาก API เข้าไปในตัวแปร products
      getProduct();
    } catch (error) {
      console.error("Failed to delete product:", error);
    }
  };
  // ******************************************************
  // ฟังก์ชันสำหรับแสดงข้อมูลจาก API
  return (
    <div className="App">
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
      </div>
      <div className="product-list">
        {isLoading && <p>Loading...</p>}
        {isError && <p>Fetching Error...</p>}
        {!isLoading && !isError && (
          <div className="product">
            {/* เอาสิ่งได้จากการอัพเดพ products มาแสดง */}
            <div className="product-preview">
              {products.map((product) => (
                <article key={product.id} className="product-card">
                  <button
                    type="button"
                    className="delete-button"
                    onClick={() => deleteProduct(product.id)}
                    // กำหนดค่า aria-label เพื่อกำหนดค่าให้กับปุ่มลบสำหรับผู้พิการ
                    aria-label={`ลบ ${product.name}`}
                  >
                    ×
                  </button>
                  <img src={product.image} alt={product.name} />
                  <h1>{product.name}</h1>
                  <h2>{product.price} Baht</h2>
                  <p>{product.description}</p>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
// ******************************************************
export default App;
