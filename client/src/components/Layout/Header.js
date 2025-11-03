import React from "react";
import { NavLink, Link } from "react-router-dom";
import { useAuth } from "../../context/auth";
import { toast } from "react-toastify";
import SearchInputs from "../Form/SearchInputs";
import useCategory from "../../hooks/useCategory";
import { Badge } from "antd";
import { useCart } from "../../context/cart";

const Header = () => {
  const [cart] = useCart();
  const [auth, setauth] = useAuth();
  const categories = useCategory();
  const handleLogout = () => {
    setauth({
      ...auth,
      user: null,
      token: "",
    });
    localStorage.removeItem("auth");
    toast.success("User Logout Successful");
  };
  return (
    <>
    <marquee behavior="" direction="left" className="cate" height='20px'><p> <small style={{color:"red"}}> In case of Defective components or broken images. Please Reload the page </small> </p></marquee>
      <nav className="navbar navbar-expand-lg bg-white sticky-top">
        <div className="container-fluid">
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <Link className="navbar-brand" to="/">
              Cypress Vine
            </Link>
            <ul className="navbar-nav ms-5 mb-2 mb-lg-0 ">
              <li className="nav-item">
                <NavLink className="nav-link" aria-current="page" to="/">
                  Home
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink
                  className="nav-link"
                  aria-current="page"
                  to="/products"
                >
                  Products
                </NavLink>
              </li>

              <li className="nav-item dropdown">
                <Link
                  className="nav-link dropdown-toggle"
                  to={"/categories"}
                  data-bs-toggle="dropdown"
                >
                  categories
                </Link>
                <ul className="dropdown-menu">
                  <li>
                    <Link className="dropdown-item" to={`/categories`}>
                      All CATEGORIES
                    </Link>
                  </li>
                  {categories?.map((c) => (
                    <li key={c._id}>
                      <Link
                        className="dropdown-item"
                        to={`/category/${c.slug}`}
                      >
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>

              {!auth.user ? (
                <>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/register">
                      Register
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/login">
                      Login
                    </NavLink>
                  </li>
                </>
              ) : (
                <>
                  <li className="nav-item dropdown">
                    <NavLink
                      className="nav-link dropdown-toggle"
                      to={"#"}
                      role="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="true"
                    >
                      {auth?.user?.name}
                    </NavLink>
                    <ul className="dropdown-menu">
                      <li>
                        <NavLink
                          className="dropdown-item"
                          to={`/dashboard/${
                            auth?.user?.role === 1 ? "admin" : "user"
                          }`}
                        >
                          DASHBOARD
                        </NavLink>
                      </li>

                      <li className="dropdown-item">
                        <NavLink
                          className="nav-link"
                          onClick={handleLogout}
                          to="/login"
                        >
                          Logout
                        </NavLink>
                      </li>
                    </ul>
                  </li>
                </>
              )}
              <li className="nav-item">
                <NavLink className="nav-link" to="/cart">
                  <div className="btn-primary position-relative">
                    CART
                    <span className="ms-2 position-absolute top-0 start-100 translate-middle p-2 bg-transparent  rounded-circle">
                      <Badge count={cart?.length} showZero></Badge>
                    </span>
                  </div>
                </NavLink>
              </li>

              <ul className="justify-content-end">
                <li className="d-flex flex-end">
                  <SearchInputs />
                </li>
              </ul>
            </ul>
          </div>
        </div>
      </nav>


      
    </>
  );
};

export default Header;
