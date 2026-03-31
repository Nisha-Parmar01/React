import { Container, Row, Col, Form, Button } from "react-bootstrap";
import "./CTA.css";

const CTA = ({ variant = "home" }) => {
  return (
    <section className={`cta-section ${variant}`}>
      <Container>
        {variant === "home" && (
          <Row className="justify-content-center text-center">
            <Col lg={8}>
              <h2 className="cta-title">
                Ready to Step Up Your Game?
              </h2>

              <p className="cta-subtitle">
                Join the Stride community and get 15% off your first order.
                Plus, early access to new releases and exclusive deals.
              </p>

              <Form className="cta-form d-flex justify-content-center flex-wrap">
                <Form.Control
                  type="email"
                  placeholder="Enter your email"
                  className="cta-input"
                />
                <Button className="cta-btn">
                  Get 15% Off
                </Button>
              </Form>

              <p className="cta-note">
                No spam, ever. Unsubscribe anytime.
              </p>
            </Col>
          </Row>
        )}
        {variant === "about" && (
          <Row className="justify-content-center text-center">
            <Col lg={8}>
              <h2 className="cta-title">
                Ready to find your perfect pair?
              </h2>

              <p className="cta-subtitle">
                Browse our collection and step into comfort and style.
                Free shipping on all orders over $75.
              </p>

              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <Button className="cta-btn">
                  Shop Now →
                </Button>

                <Button className="cta-btn-outline">
                  Browse Categories
                </Button>
              </div>
            </Col>
          </Row>
        )}

      </Container>
    </section>
  );
};

export default CTA;