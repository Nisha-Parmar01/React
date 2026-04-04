import { Link, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logoutUser } from "../../Service/Actions/Authaction";

const Header = () => {
  const user = useSelector(state => state.authReducer.user);
  const dispatch = useDispatch();
  const location = useLocation();

  const handleLogout = () => {
    dispatch(logoutUser());
  };

  const showHomeButton = !["/", "/add", "/login", "/signup"].includes(location.pathname);

  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <div className="container-fluid d-flex justify-content-between align-items-center px-0">
        <Link className="navbar-brand fw-bold mb-0" to="/">
          BlogApp
        </Link>

        <div className="d-flex align-items-center gap-3">
          {showHomeButton && (
            <Link className="btn btn-outline-light btn-sm" to="/">
              Home
            </Link>
          )}

          {user ? (
            <div className="d-flex align-items-center gap-2">
              <Link className="btn btn-light text-dark btn-sm" to="/add">
                Add
              </Link>
              <span className="text-white mb-0">
                {user.displayName || user.email}
              </span>
              <button className="btn btn-danger btn-sm" onClick={handleLogout}>
                Logout
              </button>
            </div>
          ) : (
            <Link className="btn btn-success btn-sm" to="/login">
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Header;