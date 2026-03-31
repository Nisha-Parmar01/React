import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import "./cantDecide.css";

const CantDecide = () => {
  return (
    <Container className="cant-decide my-5">
      
      <Row className="align-items-center">
        
        <Col md={6}>
          <h4 className="title">Can't decide?</h4>
          <p className="subtitle">
            Browse all our products or check out our bestsellers
          </p>
        </Col>

        <Col
          md={6}
          className="d-flex justify-content-md-end justify-content-start mt-3 mt-md-0"
        >
          <div className="btn-group-custom">
            <Button className="primary-btn">
              Shop All →
            </Button>

            <Button className="secondary-btn">
              View Sale Items
            </Button>
          </div>
        </Col>

      </Row>
    </Container>
  );
};

export default CantDecide;