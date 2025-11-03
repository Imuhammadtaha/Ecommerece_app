import React, { useState } from "react";
import Layout from "../../components/Layout/Layout";
import { BsArrowRightShort } from "react-icons/bs";

import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/auth";
import { toast } from "react-toastify";

const Login = () => {
  const [auth, setauth] = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setemail] = useState("");

  const [password, setpassword] = useState("");

  //form function
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(`http://localhost:5000/api/v1/auth/login`, {
        email,
        password,
      });
      if (res) {
        toast.success(res.data.message);
        setauth({
          ...auth,
          user: res.data.user,
          token: res.data.token,
        });
        localStorage.setItem("auth", JSON.stringify(res.data));
        navigate(location.state || "/");
      }
    } catch (error) {
      console.error(error);
      toast.error("Internal Server Error");
    }
  };
  return (
    <>
      <Layout title={"Register - MERN Ecommerece App"}>
        <div className="register">
          <div className="container-fluid spcon">
            <div className="container innerCon">
              <div className="row">
                <div className="col-lg left">
                  <img
                    src={"/images/contact.jpg"}
                    className="d-block w-100"
                    alt=""
                  />
                </div>
                <div className="col-lg right">
                  <h3 className="px-5 pt-5" style={{ overflowY: "hidden" }}>
                    Login
                  </h3>
                  <form className="p-5" onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label htmlFor="email" className="form-label">
                        Email address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={email}
                        onChange={(e) => setemail(e.target.value)}
                        className="form-control"
                        placeholder="Enter your email"
                        id="email"
                        aria-describedby="emailHelp"
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="password" className="form-label">
                        Password
                      </label>
                      <input
                        type="password"
                        name="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setpassword(e.target.value)}
                        className="form-control"
                        id="password"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="submit btn mt-3"
                      style={{ alignItems: "center" }}
                    >
                      Login
                      <BsArrowRightShort />
                    </button>

                    <button
                      type="button"
                      className="submit-forgot btn mt-4"
                      style={{ alignItems: "center" }}
                      onClick={() => {
                        navigate("/forgot-password");
                      }}
                    >
                      Forgot Password
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default Login;
