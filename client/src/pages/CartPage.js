import React, { useState, useEffect } from "react";
import Layout from "../components/Layout/Layout";
import { useCart } from "../context/cart";
import { useAuth } from "../context/auth";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import DropIn from "braintree-web-drop-in-react";
import { toast } from "react-toastify";

const CartPage = () => {
  const [auth, setAuth] = useAuth();
  const [clientToken, setClientToken] = useState();
  const [instance, setInstance] = useState("");
  const [loading, setLoading] = useState(false);
  const [cart, setCart] = useCart();
  const navigate = useNavigate();

  //total price
  const totalPrice = () => {
    try {
      let total = 0;
      cart?.map((item) => {
        total += item.price;
      });
      return total.toLocaleString("en-US", {
        style: "currency",
        currency: "USD",
      });
    } catch (error) {
      console.error(error);
    }
  };

  //delete item
  const removeCartItem = (pid) => {
    try {
      let myCart = [...cart];
      let index = myCart.findIndex((item) => item._id === pid);
      myCart.splice(index, 1);
      setCart(myCart);
      localStorage.setItem("cart", JSON.stringify(myCart));
    } catch (error) {
      console.error(error);
    }
  };

  //payemnt gateway token
  const getToken = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/v1/product/braintree/token"
      );
      setClientToken(data?.clientToken);
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    getToken();
  }, [auth?.token]);

  //Payment Method
  const handlePayment = async () => {
    try {
      setLoading(true);
      const { nonce } = await instance.requestPaymentMethod();
      const { data } = await axios.post(
        "http://localhost:5000/api/v1/product/braintree/payment",
        {
          nonce,
          cart,
        }
      );
      setLoading(false);
      localStorage.removeItem("cart");
      setCart([]);
      navigate("/dashboard/user/orders");
      toast.success("Payment Completed Successfully");
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="container">
        <div className="row ">
          <div className="col-md-12">
            <h1 className="text-center p-2 my-3 cate">{`Happy Shopping ${
              auth?.token && auth?.user?.name
            }`}</h1>
            <h4 className="text-center cate">
              {cart?.length >= 1
                ? `You Have ${cart?.length} items in your cart ${
                    auth?.token ? "" : "Please login to checkout"
                  } `
                : "Your cart is Empty"}
            </h4>
          </div>
        </div>
        <div className="row d-flex">
          <div className="col-md-8 mt-5">
            {cart?.map((p) => (
              <div className="row card flex-row mb-3">
                <div className="col-md-6">
                  <img
                    src={`http://localhost:5000/api/v1/product/product-photo/${p._id}`}
                    className="card-img-top"
                    alt={p.name}
                  />
                </div>

                <div className="col-md-6">
                  <h1 className="card-title kam">{p.name}</h1>
                  <p className="card-text cate">{p.description}...</p>
                  <h2 className="card-text cate">Price: {p.price}</h2>
                  <button
                    className="btn loading"
                    onClick={() => removeCartItem(p._id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="col-md-4 text-center">
            <h2 className="cate">Cart Summary</h2>
            <p className="cate">Total | Checkout | Payment</p>
            <hr />
            <h4 className="cate">Total: {totalPrice()} </h4>
            {auth?.user?.address ? (
              <>
                <div className="mb-3">
                  <h4 className="cate">Current Address</h4>
                  <h5 className="cate">{auth?.user?.address}</h5>
                  <button
                    className="btn cart"
                    onClick={() => navigate("/dashboard/user/profile")}
                  >
                    Update Address
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="mb-3">
                  {auth?.token ? (
                    <button
                      className="btn cart"
                      onClick={() => navigate("/dashboard/user/profile")}
                    >
                      Update Address
                    </button>
                  ) : (
                    <button
                      className="btn btn-outline-warning"
                      onClick={() => navigate("/login", { state: "/cart" })}
                    >
                      Please Login to Checkout
                    </button>
                  )}
                </div>
              </>
            )}
            <div className="mt-2">
              {!clientToken || !cart?.length ? (" ") : (
              <>
              <DropIn
                options={{
                  authorization: clientToken,
                  paypal: {
                    flow: "vault",
                  },
                }}
                onInstance={(instance) => setInstance(instance)}
                
              />
              <button
                className=" btn good cate"
                onClick={handlePayment}
                disabled={loading || !instance || !auth?.user?.address}
              >
                {loading ? "Processing....." : "Make Payment"}
              </button>
              </>
              
              )}
              
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CartPage;
