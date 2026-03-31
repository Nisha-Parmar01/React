import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import runImg from "../../assets/image/imgi_2_photo-1542291026-7eec264c27ff.jpg";
import sneakerImg from "../../assets/image/imgi_3_photo-1549298916-b41d501d3772.jpg";
import basketImg from "../../assets/image/imgi_4_photo-1579338559194-a162d19bf842.jpg";
import casualImg from "../../assets/image/imgi_5_photo-1525966222134-fcfa99b8ae77.jpg";
import bootsImg from "../../assets/image/imgi_6_photo-1638247025967-b4e38f787b76.jpg";
import sandalImg from "../../assets/image/imgi_7_photo-1603487742131-4160ec999306.jpg";
import "./Shopcategory.css";

const ShopCategory = () => {
  const categories = [
    {
      title: "Running",
      subtitle: "Performance shoes built for speed and endurance",
      products: 48,
      image: runImg,
    },
    {
      title: "Sneakers",
      subtitle: "Classic and contemporary streetwear styles",
      products: 86,
      image: sneakerImg,
    },
    {
      title: "Basketball",
      subtitle: "Court-ready shoes with superior ankle support",
      products: 32,
      image: basketImg,
    },
    {
      title: "Casual",
      subtitle: "Everyday comfort meets effortless style",
      products: 64,
      image: casualImg,
    },
    {
      title: "Boots",
      subtitle: "Rugged style for any terrain",
      products: 28,
      image: bootsImg,
    },
    {
      title: "Sandals",
      subtitle: "Breathable comfort for warmer days",
      products: 24,
      image: sandalImg,
    },
  ];

  return (
    <section className="category-section">
      <Container>
        <div className="category-header">
          <div>
            <h2>Shop by Category</h2>
            <p>Find the perfect pair for every occasion</p>
          </div>
          <a href="#">View All →</a>
        </div>
        <Row>
          {categories.map((item, index) => (
            <Col lg={4} md={6} sm={12} key={index} className="mb-4">
              <Card className="category-card">
                <div
                  className="card-bg"
                  style={{ backgroundImage: `url(${item.image})` }}
                ></div>

                <Card.Body>
                  <span className="product-count">
                    {item.products} products
                  </span>

                  <h5>{item.title}</h5>
                  <p>{item.subtitle}</p>

                  <span className="shop-btn">Shop Now →</span>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default ShopCategory;