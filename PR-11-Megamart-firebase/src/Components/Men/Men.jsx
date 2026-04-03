import "./Men.css";
import { useDispatch, useSelector } from "react-redux";
import { MdDelete } from "react-icons/md";
import {
  deleteProduct,
  getProducts,
} from "../../Service/Action/ProductAction/ProductAction";
import { FaRegEdit } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { IoChevronDownSharp } from "react-icons/io5";
import { CiHeart } from "react-icons/ci";
import Loader from "../Loader/Loader";
import "@fortawesome/fontawesome-free/css/all.min.css";

const Men = () => {
  const { products, error, loading } = useSelector(
    (state) => state.productReducer,
  );
  console.log(products);
  const { user } = useSelector((state) => state.AuthReducer);

  const [showCategory, setShowCategory] = useState(true);
  const [showBrand, setShowBrand] = useState(false);
  const [pattern, setPattern] = useState(false);
  console.log(loading);

  const [Filter, setFilter] = useState({
    categories: [],
    Brand: [],
    pattern: [],
    minPrice: 100,
    maxPrice: 10000,
  });

  const [showLoader, setShowLoader] = useState(true);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  useEffect(() => {
    const timer = setTimeout(() => setShowLoader(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleDelete = (id) => {
    dispatch(deleteProduct(id));
  };

  const handleEdit = (id) => {
    navigate(`/Edit/${id}`);
  };

  const handlecategorychange = (type, value) => {
    setFilter((prev) => {
      const selected = prev[type];
      const alreadySelected = selected.includes(value);
      const updated = alreadySelected
        ? selected.filter((item) => item !== value)
        : [...selected, value];
      return { ...prev, [type]: updated };
    });
  };

  const handlePriceChange = (type, value) => {
    if (value === "") {
      setFilter((prev) => ({
        ...prev,
        [type]: "",
      }));
    } else {
      const numValue = parseInt(value);
      if (!isNaN(numValue)) {
        setFilter((prev) => ({
          ...prev,
          [type]: numValue,
        }));
      }
    }
  };

  const menProducts = products.filter(
    (item) => item.genderType?.toLowerCase() === "men",
  );

  const filteredProducts = menProducts.filter((item) => {
    const price = parseInt(item.price) || 0;
    const minPrice = Filter.minPrice === "" ? 100 : Filter.minPrice;
    const maxPrice = Filter.maxPrice === "" ? 10000 : Filter.maxPrice;
    return (
      (Filter.categories.length === 0 ||
        Filter.categories.includes(item.categoryType)) &&
      (Filter.Brand.length === 0 || Filter.Brand.includes(item.brand)) &&
      (Filter.pattern.length === 0 ||
        item.pattern?.some((p) => Filter.pattern.includes(p))) &&
      price >= minPrice &&
      price <= maxPrice
    );
  });

  const handleclearAll = () => {
    setFilter({
      categories: [],
      Brand: [],
      pattern: [],
      minPrice: 100,
      maxPrice: 10000,
    });
  };

  const isLoaderVisible = loading || showLoader;
  return (
    <>
      <section className="mens-section">
        <div className="container-fluid">
          <div className="row d-flex">
            <div className="col-5 col-lg-3">
              <div className="sidebar p-3 border rounded">
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <p
                    className="mb-0"
                    style={{ fontSize: "1.3rem", color: "gray" }}
                  >
                    FILTERS
                  </p>
                  <button
                    className="border-1 rounded-2 px-3 py-1"
                    onClick={handleclearAll}
                  >
                    CLEAR ALL
                  </button>
                </div>
                <hr />

                {/* PRICE FILTER */}
                <div className="price d-flex justify-content-between mb-3">
                  <div>
                    <span style={{ color: "grey" }}>Min.Amount</span>
                    <input
                      type="number"
                      min={100}
                      value={Filter.minPrice}
                      onChange={(e) =>
                        handlePriceChange("minPrice", e.target.value)
                      }
                      placeholder="100"
                      style={{
                        width: "100px",
                        border: "1px solid grey",
                        padding: "5px",
                        borderRadius: "5px",
                      }}
                    />
                  </div>
                  <div>
                    <span style={{ color: "grey" }}>Max.Amount</span>
                    <input
                      type="number"
                      value={Filter.maxPrice}
                      onChange={(e) =>
                        handlePriceChange("maxPrice", e.target.value)
                      }
                      placeholder="10000"
                      style={{
                        width: "100px",
                        border: "1px solid grey",
                        padding: "5px",
                        borderRadius: "5px",
                      }}
                    />
                  </div>
                </div>

                {/* CATEGORY FILTER */}
                <div className="mb-3">
                  <div
                    className="d-flex justify-content-between align-items-center"
                    style={{ cursor: "pointer" }}
                    onClick={() => setShowCategory(!showCategory)}
                  >
                    <h6 className="mb-0">Category Type</h6>
                    <IoChevronDownSharp
                      style={{
                        transform: showCategory
                          ? "rotate(180deg)"
                          : "rotate(0deg)",
                        transition: "transform 0.3s ease",
                        fontSize: "1.1rem",
                        color: "black",
                      }}
                    />
                  </div>

                  {showCategory && (
                    <div className="mt-2 ps-2">
                      {[
                        "Blazers",
                        "cargos",
                        "jackets",
                        "jeans",
                        "joggers",
                        "Dresses",
                        "Shorts",
                        "sarees",
                        "T-shirt",
                        "shirts",
                        "Teaditional",
                      ].map((name) => (
                        <div
                          key={name}
                          className="d-flex justify-content-between"
                        >
                          <label>
                            <input
                              type="checkbox"
                              className="me-2"
                              onChange={() =>
                                handlecategorychange("categories", name)
                              }
                              checked={Filter.categories.includes(name)}
                            />{" "}
                            {name}
                          </label>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* BRAND FILTER */}
                <div>
                  <div
                    className="d-flex justify-content-between align-items-center"
                    style={{ cursor: "pointer" }}
                    onClick={() => setShowBrand(!showBrand)}
                  >
                    <h6 className="mb-0">Brand</h6>
                    <IoChevronDownSharp
                      style={{
                        transform: showBrand
                          ? "rotate(180deg)"
                          : "rotate(0deg)",
                        transition: "transform 0.3s ease",
                        fontSize: "1.1rem",
                        color: "gray",
                      }}
                    />
                  </div>

                  {showBrand && (
                    <div className="mt-2 ps-2">
                      {[
                        "Nike",
                        "AD By Arvind",
                        "Arrow",
                        "Arrow Newyork",
                        "Arrow Sport",
                        "Raymond",
                        "Levi’s",
                        "Puma",
                        "Pepe Jeans",
                        "Forever 21",
                        "Fabindia",
                        "Louis Philippe",
                        "Manyavar",
                      ].map((name) => (
                        <div
                          key={name}
                          className="d-flex justify-content-between"
                        >
                          <label>
                            <input
                              type="checkbox"
                              className="me-2"
                              onChange={() =>
                                handlecategorychange("Brand", name)
                              }
                              checked={Filter.Brand.includes(name)}
                            />{" "}
                            {name}
                          </label>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* PATTERN FILTER */}
                <div>
                  <div
                    onClick={() => setPattern(!pattern)}
                    className="d-flex justify-content-between align-items-center"
                  >
                    <h6 className="mb-0">Pattern</h6>
                    <IoChevronDownSharp
                      style={{
                        transform: pattern ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.3s ease",
                        fontSize: "1.1rem",
                        color: "black",
                      }}
                    />
                  </div>
                  {pattern && (
                    <div className="mt-2 ps-2">
                      {["Fabric Decoration", "solid", "textured", "washed"].map(
                        (name) => (
                          <div
                            key={name}
                            className="d-flex justify-content-between"
                          >
                            <label>
                              <input
                                type="checkbox"
                                className="me-2"
                                onChange={() =>
                                  handlecategorychange("pattern", name)
                                }
                                checked={Filter.pattern.includes(name)}
                              />{" "}
                              {name}
                            </label>
                          </div>
                        ),
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {error && <h1>{error}</h1>}

            {isLoaderVisible ? (
              <div
                className="col-7 col-lg-9 d-flex align-items-center justify-content-center"
                style={{ minHeight: "400px" }}
              >
                <h2>
                  <Loader></Loader>
                </h2>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="col-7 col-lg-9 p-0 text-center">
                <h3>No Data Found</h3>
              </div>
            ) : (
              <div className="col-7 col-lg-9 p-0">
                <div className="men-card">
                  <div className="row">
                    {filteredProducts.map((v) => (
                      <div key={v.id} className="col-12 col-lg-4">
                        <div className="mens-card shadow rounded">
                          <div className="men-card-image">
                            <Link to={`/product/${v.id}`}>
                              <img src={v.image} alt={v.name} />
                            </Link>
                            <CiHeart className="wishlist-icon" />
                          </div>
                          <div className="men-card-content p-2">
                            <div className="d-flex align-items-center justify-content-between">
                              <p className="mb-0">{v.name}</p>
                              <CiHeart style={{ fontSize: "1.4rem" }} />
                            </div>
                            <p
                              className="mb-0"
                              style={{ color: "grey", fontSize: "1.1rem" }}
                            >
                              {v.desc}
                            </p>
                            <p
                              className="mb-0"
                              style={{ color: "black", fontSize: "1.1rem" }}
                            >
                              ₹ {v.price}
                            </p>

                            <div className="d-flex gap-2 mt-2">
                              {user && (
                                <div className="action-buttons">
                                  <button
                                    className="btn-edit"
                                    onClick={() => handleEdit(v.id)}
                                  >
                                    <i className="fa-solid fa-pen-to-square"></i>
                                  </button>
                                  <button
                                    className="btn-delete"
                                    onClick={() => handleDelete(v.id)}
                                  >
                                    <i className="fa-solid fa-trash-can"></i>
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default Men;
