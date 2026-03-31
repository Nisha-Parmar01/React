import axios from "axios";

const BASE_URL = "http://localhost:3000/products";

const api = axios.create({
  baseURL: "http://localhost:3000",
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
  },
});

export const getProducts = async () => {
  try {
    const res = await api.get("/products");
    return res.data;
  } catch (error) {
    console.error("Get Products Error:", error);
    return [];
  }
};

export const getProductById = async (id) => {
  try {
    const res = await api.get(`/products/${id}`);
    return res.data;
  } catch (error) {
    console.error("Get Product Error:", error);
  }
};

export const addProduct = async (product) => {
  try {
    const res = await api.post("/products", product);
    return res.data;
  } catch (error) {
    console.error("Add Product Error:", error);
  }
};


export const updateProduct = async (id, product) => {
  try {
    const res = await api.put(`/products/${id}`, product);
    return res.data;
  } catch (error) {
    console.error("Update Product Error:", error);
  }
};

export const deleteProduct = async (id) => {
  try {
    await api.delete(`/products/${id}`);
    return true;
  } catch (error) {
    console.error("Delete Product Error:", error);
    return false;
  }
};

export const filterByCategory = (products, category) => {
  if (!category || category === "all") {
    return products;
  }

  return products.filter(
    (product) =>
      product.category?.toLowerCase() === category.toLowerCase()
  );
};

export const searchProducts = (products, searchTerm) => {
  if (!searchTerm) return products;

  return products.filter((product) =>
    product.title?.toLowerCase().includes(searchTerm.toLowerCase())
  );
};