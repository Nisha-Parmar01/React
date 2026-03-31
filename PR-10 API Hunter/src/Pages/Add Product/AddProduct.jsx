import { useState } from "react";
import { Container, Form, Button } from "react-bootstrap";
import { addProduct } from "../../utils/productActions";
import { useNavigate } from "react-router";

const AddProduct = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    price: "",
    category: "",
    rating: "",
    sizes: "",
    colors: "",
    image: "",
    description: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const product = {
      ...formData,
      price: Number(formData.price),
      rating: Number(formData.rating),
      sizes: formData.sizes.split(","),
      colors: formData.colors.split(","),
      createdAt: Date.now()
    };

    await addProduct(product);
    navigate("/products");
  };

  return (
    <Container className="py-5">
      <h3>Add Product</h3>

      <Form onSubmit={handleSubmit}>

        <Form.Control name="title" placeholder="Title" className="mb-3" onChange={handleChange} required />

        <Form.Control type="number" name="price" placeholder="Price" className="mb-3" onChange={handleChange} required />

        <Form.Select name="category" className="mb-3" onChange={handleChange}>
          <option>Select Category</option>
          <option value="running">Running</option>
          <option value="sneakers">Sneakers</option>
          <option value="casual">Casual</option>
          <option value="boots">Boots</option>
        </Form.Select>

        <Form.Control type="number" step="0.1" name="rating" placeholder="Rating (1-5)" className="mb-3" onChange={handleChange} />

        <Form.Control name="sizes" placeholder="Sizes (6,7,8)" className="mb-3" onChange={handleChange} />

        <Form.Control name="colors" placeholder="Colors (red,black,white)" className="mb-3" onChange={handleChange} />

        <Form.Control name="image" placeholder="Image URL" className="mb-3" onChange={handleChange} />

        <Form.Control as="textarea" name="description" placeholder="Description" className="mb-3" onChange={handleChange} />

        <Button type="submit">Add Product</Button>
      </Form>
    </Container>
  );
};

export default AddProduct;