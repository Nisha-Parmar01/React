import "./Header.css";
import { NavLink } from "react-router-dom";
import { Navbar, Nav, Container, Badge } from "react-bootstrap";
import {  FiHeart, FiShoppingBag, FiMoon } from "react-icons/fi";
import { FaBolt } from "react-icons/fa";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <>
      <div className="topbar text-center py-2">
        Free shipping on orders over $75 | Use code
        <strong> STRIDE20 </strong> for 20% off your first order
      </div>
      <Navbar expand="lg" className="shadow-sm bg-white py-3">
        <Container>
          <Navbar.Brand
            as={NavLink}
            to="/Home"
            className="d-flex align-items-center gap-2 fw-bold"
          >
            <span className="logo-icon">
              <FaBolt />
            </span>
            Stride
          </Navbar.Brand>
          <Navbar.Toggle />

          <Navbar.Collapse>
            <Nav className="mx-auto gap-lg-4 text-center">
              <Nav.Link as={NavLink} to="/Home">
                Home
              </Nav.Link>

              <Nav.Link as={NavLink} to="/Categorypage">
                Categories
              </Nav.Link>

              <Nav.Link as={NavLink} to="/products">
                Shop
              </Nav.Link>

              {/* <Nav.Link as={NavLink} to="/sale">
                Sale
              </Nav.Link> */}

              <Nav.Link as={NavLink} to="/about">
                About
              </Nav.Link>
            </Nav>

            <div className="d-flex align-items-center gap-3 fs-5">
              <Link to="/add-product" className=" add-product-btn">
                  Add Product
              </Link>
              <FiMoon className="nav-icon" />
              <FiHeart className="nav-icon" />

              <div className="position-relative">
                <FiShoppingBag className="nav-icon" />
                <Badge bg="danger" pill className="cart-badge"></Badge>
              </div>
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
};

export default Header;
