import React, { useState, useEffect } from "react";
import Layout from "../components/Layout/Layout";
import axios from "axios";
import { toast } from "react-toastify";
import { Checkbox, Radio } from "antd";
import { Prices } from "../components/Prices";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/cart";


const Homepage = () => {
  const [cart, setCart] = useCart();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [checked, setChecked] = useState([]);
  const [radio, setRadio] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  //Banner
  const [photo, setPhoto] = useState("");

  useEffect(() => {
    const fetchBannerImage = async () => {
      try {
        // Replace with the actual banner ID
        const { data } = await axios.get(
          `http://localhost:5000/api/v1/product/get-banner`
        );

        // Assuming 'data.banner[0].photo.data.data' contains the image data
        const imageData = data.banner[1].photo.data.data;

        // Convert the byte array to a base64 string
        const base64Image = btoa(
          new Uint8Array(imageData).reduce(
            (data, byte) => data + String.fromCharCode(byte),
            ""
          )
        );

        setPhoto(`data:image/jpeg;base64,${base64Image}`);
      } catch (error) {
        console.error(error);
        toast.error("Something went wrong while fetching the image");
      }
    };

    fetchBannerImage();
  }, []);

  //Get all the categories
  const getAllCategory = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/v1/category/get-category"
      );
      if (data?.success) {
        setCategories(data?.category);
      }
    } catch (error) {
      console.error(error);
      toast.error("Error Occured While Fetching Category");
    }
  };

  useEffect(() => {
    getAllCategory();
    getTotal();
  }, []);

  //getall Products
  const getAllProducts = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(
        `http://localhost:5000/api/v1/product/product-list/${page}`
      );
      setLoading(false);

      setProducts(data.products);
    } catch (error) {
      setLoading(false);
      console.error(error);
      toast.error("Something went wrong while fetching products");
    }
  };

  //Get Total Count
  const getTotal = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/v1/product/product-count"
      );
      setTotal(data?.total);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (page === 1) return;
    loadMore();
    
  }, [page]);

  //Load More
  const loadMore = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(
        `http://localhost:5000/api/v1/product/product-list/${page}`
      );
      setLoading(false);
      setProducts([...products, ...data?.products]);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  // filter By category
  const handleFilter = (value, id) => {
    let all = [...checked];
    if (value) {
      all.push(id);
    } else {
      all = all.filter((c) => c !== id);
    }
    setChecked(all);
  };

  useEffect(() => {
    if (!checked.length || !radio.length) getAllProducts();
  }, [checked.length, radio.length]);

  useEffect(() => {
    if (checked.length || radio.length) filterProduct();
    //eslint-disable-next-line
  }, [checked, radio]);

  //Get filtered Product
  const filterProduct = async () => {
    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/v1/product/product-filters",
        {
          checked,
          radio,
        }
      );
      setProducts(data?.products);
    } catch (error) {
      console.error(error);
      toast.error("Something Went Wrong While Applying Filter");
    }
  };

  return (
    <>
      <Layout
        title={"ALL  Products - Best Offers | MERN ECOMMERECE APP"}
        keywords="Contact page, Customer Support, Mern stack,Node js, MongoDB, React JS"
        description="Contact page of MERN Ecommerece shop"
      >
        <div className="container-fluid">
           {photo && (
              <img
                src={photo} // Set the base64 image data as the source
                alt="ProductPhoto"
                className="img img-responsive d-block w-100"
              />
            )}
        </div>
        <div className="container-fluid p-1 mt-2">
          <div className="row">
            <div className="col-md-2">
              <aside>

              <h5 className="text-center filter-cat">Filter By Category</h5>
              <div className="d-flex flex-column cate">
                {categories?.map((c) => (
                  <Checkbox
                    key={c._id}
                    onChange={(e) => handleFilter(e.target.checked, c._id)}
                  >
                   <h6 className="cate"> {c.name} </h6>
                  </Checkbox>
                ))}
              </div>
              {/* filter By price */}
              <h5 className="text-center filter-price">Filter By Price </h5>
              <div className="d-flex flex-column">
                <Radio.Group onChange={(e) => setRadio(e.target.value)}>
                  {Prices?.map((p) => (
                    <div key={p._id}>
                      <Radio value={p.array}> <h6 className="cate"> {p.name} </h6></Radio>
                    </div>
                  ))}
                </Radio.Group>
              </div>
              <div className="mt-5">
                <button
                  type="btn"
                  className="btn  clear"
                  onClick={() => window.location.reload()}
                >
                  Clear Filters
                </button>
              </div>
              </aside>

            </div>
            <div className="col-md-10 ps-5">
              <h1 className="text-center cate">All Products</h1>
              <div className="d-flex flex-wrap">
                {products.map((p) => (
                  <div key={p._id} className="card m-0 me-0" style={{ width: "20rem", borderRadius:"0%" }}>
                    <img
                      src={`http://localhost:5000/api/v1/product/product-photo/${p._id}`}
                      className="card-img-top"
                      alt={p.name}
                    />
                    <div className="card-body">
                      <h4 className="card-title kam">{p.name}</h4>
                      {/* <p className="card-text cate">{p.description}</p> */}
                      <p className="card-text cate">{p.price} PKR</p>
                      <button
                        className="btn detail"
                        onClick={() => navigate(`/product/${p.slug}`)}
                      >
                        View
                      </button>
                      {/* <button
                        className="btn cart ms-2"
                        onClick={() => {
                          setCart([...cart, p]);
                          localStorage.setItem('cart', JSON.stringify([...cart,p]))
                          toast.success("Item Added to cart successfully");
                        }}
                      >
                        Add to cart
                      </button> */}
                    </div>
                  </div>
                ))}
              </div>
              <div className="m-2 p-3 text-center">
                {products && products.length < total && (
                  <button
                    className="btn loading" 
                    onClick={(e) => {
                      e.preventDefault();
                      setPage(page + 1);
                    }}
                  >
                    {loading ? "Loading..." : "Load More"}
                  </button>
                )}
                
              </div>
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default Homepage;
