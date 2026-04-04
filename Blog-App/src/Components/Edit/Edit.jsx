import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Card, Form, Button, Container } from "react-bootstrap";
import { fetchPosts, updatePost } from "../../Service/Actions/PostAction";
import UploadImag from "../../Service/UploadImg";

const Edit = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const posts = useSelector((state) => state.postReducer.posts);
  const user = useSelector((state) => state.authReducer.user);
  const [imageUploading, setImageUploading] = useState(false);

   const post = posts.find(p => p.id.toString() === id);

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Tech",
    date: "",
    image: ""
  });

   useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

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

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      setImageUploading(true);
      const imageUrl = await UploadImag(file);
      setForm((prevForm) => ({ ...prevForm, image: imageUrl }));
    } catch (error) {
      console.error("Image upload failed:", error);
      alert("Image upload failed. Please try again.");
    } finally {
      setImageUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await dispatch(updatePost(id, {
      ...form,
      userId: post.userId
    }));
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
              <option value="Tech">Tech</option>
              <option value="Food">Food</option>
              <option value="Travel">Travel</option>
              <option value="Health">Health</option>
              <option value="Lifestyle">Lifestyle</option>
              <option value="Business">Business</option>
              <option value="Education">Education</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Sports">Sports</option>
              <option value="Fashion">Fashion</option>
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
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              disabled={imageUploading}
            />
            {imageUploading && (
              <div className="text-muted mt-2">Uploading image...</div>
            )}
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

          {form.image && (
            <div className="mb-3">
              <img
                src={form.image}
                alt="Preview"
                className="img-fluid rounded"
                style={{ maxHeight: "200px", objectFit: "cover" }}
              />
            </div>
          )}

          <Button variant="success" type="submit" className="w-100">
            Update Post
          </Button>
        </Form>
      </Card>
    </Container>
  );
};

export default Edit;