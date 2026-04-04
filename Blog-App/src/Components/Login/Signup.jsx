import { useState, useEffect } from "react";
import { Form, Button, Card, Container } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { signupUser } from "../../Service/Actions/Authaction";
import { Link, useNavigate } from "react-router-dom";

const Signup = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(state => state.authReducer.user);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (user && submitted) {
      alert("Signup successful");
      setSubmitted(false);
      navigate("/");
    }
  }, [user, submitted, navigate]);

  const handleSignup = (e) => {
    e.preventDefault();
    setSubmitted(true);
    dispatch(signupUser(email, password));
  };

  return (
    <Container className="d-flex justify-content-center align-items-center vh-100">
      <Card className="p-4 shadow-lg" style={{ width: "25rem" }}>
        <h3 className="text-center mb-3">Sign Up</h3>

        <Form onSubmit={handleSignup}>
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

          <Button variant="success" type="submit" className="w-100 mb-2">
            Sign Up
          </Button>
        </Form>

        <p className="text-center">
          Already have an account?
          <Link to="/login" className="ms-2 text-primary">
            Sign In
          </Link>
        </p>
      </Card>
    </Container>
  );
};

export default Signup;