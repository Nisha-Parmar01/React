import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addPost, fetchPosts } from "../../Service/Actions/PostAction";
import { useNavigate } from "react-router-dom";
import UploadImag from "../../Service/UploadImg";

const PostForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(state => state.authReducer.user);

  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Tech",
    date: "",
    image: ""
  });

  const [errors, setErrors] = useState({
    title: "",
    description: "",
    date: "",
    image: ""
  });

  const [loading, setLoading] = useState(false);
  const [imageUploading, setImageUploading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prevForm) => ({ ...prevForm, [name]: value }));
    setErrors((prevErrors) => ({ ...prevErrors, [name]: "" }));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      try {
        setImageUploading(true);
        const imageUrl = await UploadImag(file);
        setForm((prevForm) => ({ ...prevForm, image: imageUrl }));
        setErrors((prevErrors) => ({ ...prevErrors, image: "" }));
      } catch (error) {
        console.error("Image upload failed:", error);
        alert("Image upload failed. Please try again.");
      } finally {
        setImageUploading(false);
      }
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.title.trim()) {
      newErrors.title = "Title is required.";
    }
    if (!form.description.trim()) {
      newErrors.description = "Description is required.";
    }
    if (!form.date) {
      newErrors.date = "Date is required.";
    }
    if (!form.image) {
      newErrors.image = "Image is required.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      alert("Please login to add a post");
      navigate("/login");
      return;
    }

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);

      const generatedId = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
      const newPost = {
        id: generatedId,
        ...form,
        userId: user.uid,
        createdAt: new Date().toISOString()
      };

      console.log("Adding post:", newPost);

      await dispatch(addPost(newPost));

      console.log("Post added successfully");
      setForm({
        title: "",
        description: "",
        category: "Tech",
        date: "",
        image: ""
      });

      navigate("/");

    } catch (error) {
      console.log("Error adding post:", error);
      alert("Failed to add post: " + error.message);
    } finally {
      setLoading(false); 
    }
  };

  return (
    <div className="container mt-4 col-md-6">
      <div className="card shadow p-4">
        <h3 className="text-center mb-3">Add Blog</h3>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="text"
              name="title"
              className={`form-control ${errors.title ? "is-invalid" : ""}`}
              placeholder="Title"
              value={form.title}
              onChange={handleChange}
            />
            {errors.title && <div className="invalid-feedback">{errors.title}</div>}
          </div>

          <div className="mb-3">
            <textarea
              name="description"
              className={`form-control ${errors.description ? "is-invalid" : ""}`}
              placeholder="Description"
              value={form.description}
              onChange={handleChange}
            />
            {errors.description && <div className="invalid-feedback">{errors.description}</div>}
          </div>

          <div className="mb-3">
            <input
              type="date"
              name="date"
              className={`form-control ${errors.date ? "is-invalid" : ""}`}
              value={form.date}
              onChange={handleChange}
            />
            {errors.date && <div className="invalid-feedback">{errors.date}</div>}
          </div>

          <select
            name="category"
            className="form-control mb-3"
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
          </select>

          <div className="mb-3">
            <input
              type="file"
              accept="image/*"
              className={`form-control ${errors.image ? "is-invalid" : ""}`}
              onChange={handleImageUpload}
              disabled={imageUploading}
            />
            {errors.image && <div className="invalid-feedback">{errors.image}</div>}
          </div>

          {imageUploading && (
            <div className="mb-3 text-center">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Uploading...</span>
              </div>
              <p>Uploading image...</p>
            </div>
          )}

          {form.image && (
            <div className="mb-3">
              <img
                src={form.image}
                alt="Preview"
                style={{ width: "100%", height: "200px", objectFit: "cover" }}
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/400x200?text=Invalid+Image+URL";
                }}
              />
            </div>
          )}

          <button
            className="btn btn-success w-100"
            disabled={loading || imageUploading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Adding...
              </>
            ) : (
              "Add Post"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PostForm;