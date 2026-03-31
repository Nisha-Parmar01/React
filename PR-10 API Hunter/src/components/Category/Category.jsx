import { Container, Row, Col } from "react-bootstrap";
import runinig from "../../assets/image/imgi_2_photo-1542291026-7eec264c27ff.jpg";
import snakers from "../../assets/image/imgi_3_photo-1549298916-b41d501d3772.jpg";
import casualImg from "../../assets/image/imgi_5_photo-1525966222134-fcfa99b8ae77.jpg";
import basketImg from "../../assets/image/imgi_4_photo-1579338559194-a162d19bf842.jpg";
import bootsImg from "../../assets/image/imgi_6_photo-1638247025967-b4e38f787b76.jpg";
import sandalImg from "../../assets/image/imgi_7_photo-1603487742131-4160ec999306.jpg";




import "./category.css";

const Category= () => {
  return (
    <section className="category-section py-5">
      <Container>
        <h2 className="fw-bold mb-2">Shop by Category</h2>
        <p className="text-muted mb-4">
          Find the perfect shoes for every occasion and activity
        </p>

        <Row className="g-4">
          <Col lg={8}>
            <div className="category-card large">
              <img src={runinig} alt="" />
              <div className="overlay">
                <span>48 products</span>
                <h3>Running</h3>
                <p>Performance shoes built for speed and endurance</p>
                <button>Shop Now →</button>
              </div>
            </div>
          </Col>


          <Col lg={4}>
            <div className="category-card small mb-4">
              <img src={snakers} alt="" />
              <div className="overlay">
                <span>86 products</span>
                <h5>Sneakers</h5>
                <p>Classic and contemporary streetwear styles</p>
                <button>Shop Now →</button>
              </div>
            </div>

            <div className="category-card small">
              <img src={basketImg} alt="" />
              <div className="overlay">
                <span>32 products</span>
                <h5>Basketball</h5>
                <p>Court-ready shoes with superior ankle support</p>
                <button>Shop Now →</button>
              </div>
            </div>
          </Col>

          <Col lg={4} md={6}>
            <div className="category-card small">
              <img src={casualImg} alt="" />
              <div className="overlay">
                <span>64 products</span>
                <h5>Casual</h5>
                <p>Everyday comfort meets effortless style</p>
                <button>Shop Now →</button>
              </div>
            </div>
          </Col>

          <Col lg={4} md={6}>
            <div className="category-card small">
              <img src={bootsImg} alt="" />
              <div className="overlay">
                <span>28 products</span>
                <h5>Boots</h5>
                <p>Rugged style for any terrain</p>
                <button>Shop Now →</button>
              </div>
            </div>
          </Col>

          <Col lg={4} md={6}>
            <div className="category-card small">
              <img src={sandalImg} alt="" />
              <div className="overlay">
                <span>24 products</span>
                <h5>Sandals</h5>
                <p>Breathable comfort for warmer days</p>
                <button>Shop Now →</button>
              </div>
            </div>
          </Col>

        </Row>
      </Container>
    </section>
  );
};

export default Category;