import { Card, Button, Badge } from "react-bootstrap";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deletePost, fetchPosts } from "../../Service/Actions/PostAction";
import { useParams, Link, useNavigate } from "react-router-dom";

const PostDetails = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const posts = useSelector((state) => state.postReducer.posts);
  const user = useSelector((state) => state.authReducer.user);

  useEffect(() => {
    if (posts.length === 0) {
      dispatch(fetchPosts());
    }
  }, [dispatch, posts.length]);

  const post = posts.find(p => p.id === id);

  if (!post) {
    return <div className="container mt-4">Post not found</div>;
  }

  const handleDelete = () => {
    if (window.confirm("Are you sure to delete this post?")) {
      dispatch(deletePost(post.id));
      navigate("/");
    }
  };

  return (
    <div className="container mt-4">
      <Card className="shadow-lg mb-4 h-100">
        {post.image && (
          <Card.Img
            variant="top"
            src={post.image}
            style={{ height: "200px", objectFit: "cover" }}
          />
        )}

        <Card.Body>
          <Badge bg="primary" className="mb-2">
            {post.category}
          </Badge>

          <Card.Title>{post.title}</Card.Title>

          <Card.Text>
            {post.description}
          </Card.Text>

          <small className="text-muted">
            {new Date(post.date).toLocaleDateString()}
          </small>

          {user && post.userId === user.uid && (
            <div className="mt-3 d-flex justify-content-between">
              <Link to={`/edit/${post.id}`}>
                <Button variant="warning" size="sm">
                  Edit
                </Button>
              </Link>

              <Button
                variant="danger"
                size="sm"
                onClick={handleDelete}
              >
                Delete
              </Button>
            </div>
          )}
        </Card.Body>
      </Card>
    </div>
  );
};

export default PostDetails;