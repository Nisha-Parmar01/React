import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  getSingleProduct,
  clearProduct,
} from "../../Service/Action/ProductAction/ProductAction";
import Loader from "../Loader/Loader";
import "./ProductDetail.css";

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { product, loading, error } = useSelector(
    (state) => state.productReducer,
  );
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (id) {
      dispatch(getSingleProduct(id));
    }

    return () => {
      dispatch(clearProduct());
    };
  }, [dispatch, id]);

  const sizes = product?.sizes || ["S", "M", "L", "XL" ,"xxL"];

  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const cartItem = {
      id: product?.id,
      name: product?.name,
      price: product?.price,
      image: product?.image,
      size: selectedSize,
      quantity,
    };

    const existing = cart.find(
      (item) => item.id === cartItem.id && item.size === selectedSize,
    );

    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push(cartItem);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product added to cart successfully!");
  };

  const handleBack = () => {
    navigate(-1);
  };

  if (loading || !product) {
    return (
      <div className="product-detail-loading">
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="product-detail-error">
        <h3>Error: {error}</h3>
        <button className="btn btn-secondary" onClick={handleBack}>
          Back
        </button>
      </div>
    );
  }

  return (
    <section className="product-detail-section container py-4">
      <button className="btn btn-outline-dark mb-3" onClick={handleBack}>
        {"<"} Back
      </button>

      <div className="product-detail-card row gx-4">
        <div className="col-12 col-md-6">
          <div className="detail-image-box">
            <img src={product.image} alt={product.name} />
          </div>
        </div>

        <div className="col-12 col-md-6">
          <h2>{product.name}</h2>
          <p className="text-muted">{product.desc}</p>
          <h3 className="product-price">₹ {product.price}</h3>

          <div className="mb-3">
            <label className="form-label">Select Size:</label>
            <div className="d-flex gap-2">
              {sizes.map((size) => (
                <button
                  key={size}
                  className={`size-btn ${selectedSize === size ? "active" : ""}`}
                  onClick={() => setSelectedSize(size)}
                  type="button"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-3 d-flex align-items-center gap-2">
            <label className="form-label mb-0">Qty:</label>
            <input
              type="number"
              min={1}
              value={quantity}
              className="form-control"
              style={{ width: "80px" }}
              onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
            />
          </div>

          <button className="btn-add-cart" onClick={handleAddToCart}>
            Add to Cart
          </button>

          <div className="mt-3">
            <strong>Category:</strong> {product.categoryType || "-"}
          </div>
          <div>
            <strong>Brand:</strong> {product.brand || "-"}
          </div>
          <div>
            <strong>Gender:</strong> {product.genderType || "-"}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetail;
