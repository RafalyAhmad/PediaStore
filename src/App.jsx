import { useEffect, useState } from "react";
import getProduct from "./fetchApi";
import "./index.css";

function App() {
  const [productDetail, setProductDetail] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);

  // useEffect untuk mengambil data produk saat komponen pertama kali di-mount
  useEffect(() => {
    const fetchProduct = async () => {
      const data = await getProduct();
      if (data) {
        setProductDetail(data);
        setFilteredProducts(data); // semua produk ditampilkan di filter
      }
    };
    fetchProduct();
  }, []);

  const handleSearchChange = (event) => {
    const value = event.target.value;
    setSearchTerm(value); // Update state searchTerm

    // filter dari productDetail (data asli)
    const newFilteredItems = productDetail.filter(
      (product) =>
        product.title.toLowerCase().includes(value.toLowerCase()) || // Contoh pencarian berdasarkan judul
        product.category.toLowerCase().includes(value.toLowerCase()) // Atau berdasarkan kategori
    );
    setFilteredProducts(newFilteredItems); // Update state filteredProducts
  };

  const Card = ({ productData }) => {
    if (!productData) {
      return (
        <div className="bg-gray-700 text-white p-6 rounded-lg shadow-lg">
          Loading data details...
        </div>
      );
    }

    return (
      <div className=" rounded-lg shadow-lg p-6 w-96 m-3">
        <p className="text-gray-100 mb-2">
          <span className="font-semibold text-white">
            <div className="flex justify-center items-center">
              <img
                className="w-32 h-32 "
                src={productData.image}
                alt={productData.title}
              />{" "}
            </div>
          </span>
        </p>
        <h2 className="text-2xl font-bold mb-4 text-black">
          Id Product : {productData.id}
        </h2>
        <p className="text-black mb-2">
          <span className="font-semibold text-black">Title:</span>
          {productData.title && productData.title.length > 35
            ? `${productData.title.substring(0, 35)}...`
            : productData.title}{" "}
        </p>
        <p className="text-black mb-2">
          <span className="font-semibold text-black">Harga:</span>$
          {productData.price}
        </p>
        <p className="text-black mb-2">
          <span className="font-semibold text-black">Kategori:</span>
          {productData.category}
        </p>
      </div>
    );
  };

  return (
    <div>
      <p className="text-green-600 p-3 text-3xl ">PediaStore </p>
      <div className="p-4">
        <input
          type="text"
          placeholder="Cari produk berdasarkan judul atau kategori..."
          value={searchTerm} // Gunakan state searchTerm
          onChange={handleSearchChange} // Gunakan fungsi handleSearchChange
          className="w-full p-2 border border-gray-300 rounded-md"
        />
      </div>
      <div>
        <p className="text-center text-2xl">
          Hasil dari pencarian :"{searchTerm} "
        </p>
      </div>
      {filteredProducts.length === 0 && searchTerm !== "" ? (
        <p className="text-center text-gray-500 mt-4">
          Tidak ada produk yang ditemukan untuk "{searchTerm}".
        </p>
      ) : null}

      <div className="flex flex-wrap justify-center items-center min-h-screen  gap-2">
        {filteredProducts.map((barang) => (
          <Card key={barang.id} productData={barang} />
        ))}
      </div>
    </div>
  );
}

export default App;
