import React, { useState } from "react";
import Layout from "../../components/Layout/Layout";
import { BsArrowRightShort } from "react-icons/bs";
import { toast } from 'react-toastify';
import axios from "axios";
import { useNavigate } from "react-router-dom";
const Regsiter = () => {
  const navigate = useNavigate();
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [phone, setphone] = useState("");
  const [password, setpassword] = useState("");
  const [address, setaddress] = useState("");
  const [answer, setanswer] = useState("");

  //form function
  const handleSubmit = async (e) => {
    e.preventDefault();
    

    try {
      const res = await axios.post(
        `${process.env.REACT_APP_API}/api/v1/auth/register`,
        { name, email, password, phone, address,answer }
      );
      if (res) {
        toast.success(res.data.message)
        navigate("/login");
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
                  <img src={"/images/contact.jpg"} className="d-block w-100" alt=""/>
                </div>
                <div className="col-lg right">
                  <h3 className="px-5 pt-5" style={{ overflowY: "hidden" }}>
                    Sign Up
                  </h3>
                  <form className="p-5" onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label htmlFor="name" className="form-label">
                        Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={name}
                        onChange={(e) => setname(e.target.value)}
                        className="form-control "
                        placeholder="Enter your name"
                        id="name"
                        aria-describedby=""
                        required
                      />
                    </div>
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

                    <div className="mb-3">
                      <label htmlFor="phone" className="form-label">
                        Phone No
                      </label>
                      <input
                        placeholder="Enter your phone no"
                        type="number"
                        name="phone"
                        inputMode="numeric"
                        pattern="[0-9]"
                        value={phone}
                        onChange={(e) => setphone(e.target.value)}
                        className="form-control"
                        id="phone"
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="address" className="form-label">
                        Address
                      </label>
                      <input
                        placeholder="Enter your address"
                        type="text"
                        name="address"
                        value={address}
                        onChange={(e) => setaddress(e.target.value)}
                        className="form-control"
                        id="address"
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="answer" className="form-label">
                        Question
                      </label>
                      <input
                        placeholder="Enter your Top secret"
                        type="text"
                        name="address"
                        value={answer}
                        onChange={(e) => setanswer(e.target.value)}
                        className="form-control"
                        id="answer"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="submit btn my-5"
                      style={{ alignItems: "center" }}
                    >
                      Submit
                      <BsArrowRightShort />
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

export default Regsiter;
