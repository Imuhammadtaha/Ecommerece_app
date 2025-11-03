import Layout from "../../components/Layout/Layout";
import React, { useState } from "react";
import { BsArrowRightShort } from "react-icons/bs";

import axios from "axios";
import { useNavigate } from "react-router-dom";
// import { useAuth } from "../../context/auth";
import { toast } from "react-toastify";
const ForgotPassword = () => {
  const navigate = useNavigate();

  const [email, setemail] = useState("");

  const [newPassword, setNewpassword] = useState("");
  const [answer, setanswer] = useState("");

  //form function
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        `http://localhost:5000/api/v1/auth/forgot-password`,
        { email, newPassword, answer }
      );
      if (res) {
        toast.success(res.data.message);

        navigate("/login");
      }
    } catch (error) {
      console.error(error);
      toast.error("Internal Server Error");
    }
  };

  return (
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
                    <label htmlFor="answer" className="form-label">
                      Answer
                    </label>
                    <input
                      type="text"
                      name="answer"
                      value={answer}
                      onChange={(e) => setanswer(e.target.value)}
                      className="form-control"
                      placeholder="Enter your Top secret to authenticate"
                      id="answer"
                      aria-describedby="emailHelp"
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="password" className="form-label">
                      New Password
                    </label>
                    <input
                      type="password"
                      name="password"
                      placeholder="Enter your New password"
                      value={newPassword}
                      onChange={(e) => setNewpassword(e.target.value)}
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
                    Reset
                    <BsArrowRightShort />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ForgotPassword;
