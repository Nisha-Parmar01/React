import { useEffect, useState } from "react";
import { Container, Form, Button } from "react-bootstrap";
import { useNavigate, useParams } from "react-router";
import {
  getProductById,
  updateProduct,
} from "../../utils/productActions";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState(null);

  useEffect(() => {
    const loadProduct = async () => {
      const data = await getProductById(id);

      setFormData({
        ...data,
        sizes: data.sizes?.join(",") || "",
        colors: data.colors?.join(",") || "",
      });
    };

    loadProduct();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const updatedProduct = {
      ...formData,
      price: Number(formData.price),
      rating: Number(formData.rating),
      sizes: formData.sizes.split(","),
      colors: formData.colors.split(","),
    };

    await updateProduct(id, updatedProduct);
    navigate("/products");
  };

  if (!formData) return <h3>Loading...</h3>;

  return (
    <Container className="py-5">
      <h3>Edit Product</h3>

      <Form onSubmit={handleSubmit}>
        <Form.Control
          name="title"
          value={formData.title}
          onChange={handleChange}
          className="mb-3"
        />

        <Form.Control
          name="price"
          value={formData.price}
          onChange={handleChange}
          className="mb-3"
        />

        <Form.Control
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="mb-3"
        />

        <Form.Control
          name="rating"
          value={formData.rating}
          onChange={handleChange}
          className="mb-3"
        />

        <Form.Control
          name="sizes"
          value={formData.sizes}
          onChange={handleChange}
          className="mb-3"
        />

        <Form.Control
          name="colors"
          value={formData.colors}
          onChange={handleChange}
          className="mb-3"
        />

        <Form.Control
          name="image"
          value={formData.image}
          onChange={handleChange}
          className="mb-3"
        />

        <Form.Control
          as="textarea"
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="mb-3"
        />

        <Button type="submit">Update</Button>
      </Form>
    </Container>
  );
};

export default EditProduct;