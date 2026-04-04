import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts } from "../../Service/Actions/PostAction";
import { Link } from "react-router-dom";

const PostList = () => {
  const dispatch = useDispatch();
  const posts = useSelector(state => state.postReducer.posts);
  const user = useSelector(state => state.authReducer.user);
  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  const filteredPosts = posts.filter(post => {
    const query = search.toLowerCase();
    return (
      post.title.toLowerCase().includes(query) ||
      post.category.toLowerCase().includes(query) ||
      post.description.toLowerCase().includes(query)
    );
  });

  return (
    <div className="container mt-4">
      <div className="text-center mb-4">
        {user && (
          <p className="text-muted">Welcome, {user.displayName || user.email}</p>
        )}
      </div>

      <div className="mb-4">
        <input
          type="search"
          className="form-control"
          placeholder="Search posts by title, category, or description"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filteredPosts.length === 0 ? (
        <div className="text-center text-muted">
          {search ? "No posts match your search." : "No posts available yet."}
        </div>
      ) : (
        <div className="row">
          {filteredPosts.map(post => (
            <div className="col-md-4 mb-4" key={post.id}>
              <Link to={`/post/${post.id}`} className="text-decoration-none">
                <div className="card shadow h-100">
                  <img
                    src={post.image || "https://via.placeholder.com/400x200?text=No+Image"}
                    className="card-img-top"
                    alt={post.title}
                    style={{ height: "200px", objectFit: "cover" }}
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/400x200?text=Invalid+Image+URL";
                    }}
                  />

                  <div className="card-body">
                    <span className="badge bg-primary">{post.category}</span>
                    <h5>{post.title}</h5>
                    <p>{post.description.slice(0, 50)}...</p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PostList;