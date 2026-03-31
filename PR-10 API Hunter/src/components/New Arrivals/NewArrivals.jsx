import { Container, Row, Col, Card } from "react-bootstrap";
import { FaStar,FaRegHeart } from "react-icons/fa";
import basketImg from "../../assets/image/imgi_4_photo-1579338559194-a162d19bf842.jpg";
import sandalImg from "../../assets/image/imgi_7_photo-1603487742131-4160ec999306.jpg";
import Running from "../../assets/image/imgi_9_photo-1606107557195-0e29a4b5b4aa.jpg";
import sandalImg1 from "../../assets/image/imgi_13_photo-1562183241-b937e95585b6.jpg";
import "./NewArrivals.css";

const products = [
  {
    id: 1,
    name: "Court Dominator X",
    category: "Basketball",
    price: 199,
    rating: 4.7,
    tag: "NEW",
    img: basketImg,
  },
  {
    id: 2,
    name: "Summer Slide Sport",
    category: "Sandals",
    price: 49,
    rating: 4.5,
    tag: "NEW",
    img: sandalImg,
  },
  {
    id: 3,
    name: "Marathon Elite",
    category: "Running",
    price: 249,
    rating: 4.9,
    tag: "NEW",
    img: Running,
  },
  {
    id: 4,
    name: "Cloud 9 Recovery",
    category: "Sandals",
    price: 59,
    rating: 4.8,
    tag: "NEW",
    img: sandalImg1,
  },
];

const NewArrivals = () => {
  return (
    <section className="new-arrivals">
      <Container>
        <div className="arrivals-header">
          <div>
            <span className="badge">● Just Dropped</span>
            <h2>New Arrivals</h2>
            <p>Fresh styles just landed — be the first to rock them</p>
          </div>

          <a href="#" className="view-all">
            Shop New Arrivals →
          </a>
        </div>
        <Row className="g-4">
          {products.map((item) => (
            <Col lg={3} md={6} sm={12} key={item.id}>
              <Card className="arrival-card">
                <div className="img-box">
                  <Card.Img src={item.img} />

                  <span className="new-badge">{item.tag}</span>
                  <div className="hover-cart">
                    <button className="cart-btn">Add to Cart</button>
                    <button className="wish-btn color-white">
                      <FaRegHeart />
                    </button>
                  </div>
                </div>

                <Card.Body>
                  <div className="top-info">
                    <small>{item.category}</small>
                    <span className="rating">
                     <FaStar />{item.rating}
                    </span>
                  </div>

                  <h6>{item.name}</h6>

                  <h5>${item.price}</h5>

                  <div className="colors">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>

                  <p className="sizes">11 sizes available</p>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default NewArrivals;
