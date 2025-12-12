import axios from "axios";

const url = "https://fakestoreapi.com/products";

const getProduct = async () => {
  try {
    const response = await axios.get(`${url}`);
    return response.data;
  } catch (error) {
    console.error("Terjadi error saat mengambil data:", error);
  }
};
export default getProduct;
