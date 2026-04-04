import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { Card, Form, Button, Container } from "react-bootstrap";
import { updatePost } from "../../Service/Actions/PostAction";

const Edit = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const posts = useSelector((state) => state.postReducer.posts);
  const user = useSelector((state) => state.authReducer.user);

  const post = posts.find(p => p.id === id);

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Tech",
    date: "",
    image: ""
  });

  useEffect(() => {
    if (post) {
      setForm({
        title: post.title,
        description: post.description,
        category: post.category,
        date: post.date,
        image: post.image
      });
    }
  }, [post]);

  if (!post) {
    return <div className="container mt-4">Post not found</div>;
  }

  if (!user || post.userId !== user.uid) {
    return <div className="container mt-4">Unauthorized</div>;
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updatePost(id, form));
    navigate(`/post/${id}`);
  };

  return (
    <Container className="mt-4 col-md-6">
      <Card className="shadow p-4">
        <h3 className="text-center mb-3">Edit Blog</h3>

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Control
              type="text"
              name="title"
              placeholder="Title"
              value={form.title}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Control
              as="textarea"
              name="description"
              placeholder="Description"
              value={form.description}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Select
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              <option>Tech</option>
              <option>Food</option>
              <option>Travel</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Control
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Control
              type="text"
              name="image"
              placeholder="Image URL"
              value={form.image}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Button variant="success" type="submit" className="w-100">
            Update Post
          </Button>
        </Form>
      </Card>
    </Container>
  );
};

export default Edit;