import { useEffect, useState } from "react";
import { Container, Row, Col, Form, Card, Button } from "react-bootstrap";
import { getProducts, deleteProduct } from "../../utils/productActions";
import { FiEdit2, FiTrash2, FiSearch, FiHeart } from "react-icons/fi";
import { useNavigate } from "react-router";
import "./Products.css";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");

  const navigate = useNavigate();

  // LOAD PRODUCTS
  const loadProducts = async () => {
    const data = await getProducts();
    setProducts(data);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  // DELETE
  const handleDelete = async (id) => {
    if (window.confirm("Delete product?")) {
      await deleteProduct(id);
      loadProducts();
    }
  };

  // SEARCH
  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase()),
  );

  // SORT
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sort === "low") return a.price - b.price;
    if (sort === "high") return b.price - a.price;
    if (sort === "rating") return (b.rating || 0) - (a.rating || 0);
    return 0;
  });

  return (
    <section className="products-page">
      <Container fluid>
        <Row>
          {/* SIDEBAR */}
          <Col lg={3} className="filter-sidebar">
            <h5>Categories</h5>
            <ul>
              <li>Running (4)</li>
              <li>Sneakers (6)</li>
              <li>Casual (3)</li>
              <li>Boots (2)</li>
            </ul>
          </Col>

          {/* PRODUCTS */}
          <Col lg={9}>
            <div className="products-top">
              <h3>Products</h3>

              <div className="top-actions">
                <div className="search-box">
                  <FiSearch />
                  <Form.Control
                    placeholder="Search..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                <Form.Select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                >
                  <option value="">Sort</option>
                  <option value="low">Price Low</option>
                  <option value="high">Price High</option>
                  <option value="rating">Top Rated</option>
                </Form.Select>
              </div>
            </div>

            <Row>
              {sortedProducts.map((item) => (
                <Col lg={4} md={6} key={item.id}>
                  <Card className="product-card">
                    {/* IMAGE AREA */}
                    <div className="img-box">
                      <Card.Img src={item.image} />

                      <Button className="add-cart">Add To Cart</Button>

                      <span className="wishlist">
                        <FiHeart />
                      </span>
                    </div>

                    {/* BODY */}
                    <Card.Body className="card-body-custom">
                      {/* CATEGORY */}
                      <p className="category">{item.category}</p>

                      {/* TITLE */}
                      <h6 className="title">{item.title}</h6>

                      {/* PRICE + RATING */}
                      <div className="price-rating">
                        <p className="price">${item.price}</p>

                        <div className="rating">⭐ {item.rating || 4.5}</div>
                      </div>

                      {/* COLORS */}
                      <div className="colors">
                        {(Array.isArray(item.colors)
                          ? item.colors
                          : item.colors?.split(",")
                        )?.map((c, i) => (
                          <span key={i} style={{ backgroundColor: c }} />
                        ))}
                      </div>

                      {/* SIZES */}
                      <div className="sizes">
                        {item.sizes?.map((s, i) => (
                          <span key={i}>{s}</span>
                        ))}
                      </div>

                      {/* ACTIONS */}
                      <div className="card-actions">
                        <Button
                          variant="light"
                          className="icon-btn edit"
                          onClick={() => navigate(`/edit-product/${item.id}`)}
                        >
                          <FiEdit2 />
                        </Button>

                        <Button
                          variant="light"
                          className="icon-btn delete"
                          onClick={() => handleDelete(item.id)}
                        >
                          <FiTrash2 />
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Products;
