import { useState, useEffect } from "react";
import { Form, Button, Card, Container } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { loginUser, googleLogin } from "../../Service/Actions/Authaction";
import { Link, useNavigate } from "react-router-dom";

const Signin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.authReducer.user);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (user && submitted) {
      alert("Login successful");
      setSubmitted(false);
      navigate("/");
    }
  }, [user, submitted, navigate]);

  const handleLogin = (e) => {
    e.preventDefault();
    setSubmitted(true);
    dispatch(loginUser(email, password));
  };

  const handleGoogleLogin = async () => {
    try {
      setSubmitted(true);
      await dispatch(googleLogin());
    } catch (error) {
      setSubmitted(false);
      console.error("Google login failed:", error);
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center vh-100">
      <Card className="p-4 shadow-lg" style={{ width: "25rem" }}>
        <h3 className="text-center mb-3">Sign In</h3>

        <Form onSubmit={handleLogin}>
          <Form.Group className="mb-3">
            <Form.Control
              type="email"
              placeholder="Enter Email"
              onChange={(e) => setEmail(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Control
              type="password"
              placeholder="Enter Password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </Form.Group>

          <Button variant="primary" type="submit" className="w-100 mb-2">
            Sign In
          </Button>
        </Form>

        {/* Google Login */}
        <Button
          variant="danger"
          className="w-100 mb-3"
          onClick={handleGoogleLogin}
        >
          Sign in with Google
        </Button>

        <p className="text-center">
          Don’t have an account?
          <Link to="/signup" className="ms-2 text-primary">
            Sign Up
          </Link>
        </p>
      </Card>
    </Container>
  );
};

export default Signin;
