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

  const [loading, setLoading] = useState(false);
  const [imageUploading, setImageUploading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      try {
        setImageUploading(true);
        const imageUrl = await UploadImag(file);
        setForm({ ...form, image: imageUrl });
      } catch (error) {
        console.error("Image upload failed:", error);
        alert("Image upload failed. Please try again.");
      } finally {
        setImageUploading(false);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      alert("Please login to add a post");
      navigate("/login");
      return;
    }

    if (!form.title || !form.description || !form.date || !form.image) {
      alert("All fields required");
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
          <input
            type="text"
            name="title"
            className="form-control mb-3"
            placeholder="Title"
            value={form.title}
            onChange={handleChange}
          />

          <textarea
            name="description"
            className="form-control mb-3"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
          />

          <input
            type="date"
            name="date"
            className="form-control mb-3"
            value={form.date}
            onChange={handleChange}
          />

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

          <input
            type="file"
            accept="image/*"
            className="form-control mb-3"
            onChange={handleImageUpload}
            disabled={imageUploading}
          />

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