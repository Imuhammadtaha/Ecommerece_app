import React, { useEffect, useState } from "react";
import Layout from "../components/Layout/Layout";
import axios from "axios";
import { toast } from "react-toastify";
import { useCart } from "../context/cart";
import { useParams, useNavigate } from "react-router-dom";
import ReactImageMagnify from "react-image-magnify";

const ProductDetails = () => {
  const [cart, setCart] = useCart();

  const { slug } = useParams(); // Destructure slug directly
  const [product, setProduct] = useState({});
  const [category, setCategory] = useState("");
  const [relatedProducts, setRelatedProducts] = useState([]);
  const navigate = useNavigate();

  // Fetch product details
  useEffect(() => {
    const getProduct = async () => {
      try {
        const { data } = await axios.get(
          `http://localhost:5000/api/v1/product/get-product/${slug}`
        );
        setProduct(data?.product);
        setCategory(data?.product.category.name);
        getSimilarProducts(data?.product._id, data?.product.category._id);
      } catch (error) {
        console.error(error); // Use console.error for errors
      }
    };

    if (slug) getProduct();
  }, [slug]); // Add slug as a dependency

  //GET SIMILAR PRODUCTS
  const getSimilarProducts = async (pid, cid) => {
    try {
      const { data } = await axios.get(
        `http://localhost:5000/api/v1/product/related-product/${pid}/${cid}`
      );
      setRelatedProducts(data?.products);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Layout>
      <div className="container-fluid m-3 p-3">
        <div className="row">
          <div className="container">
            <div className="row">
              <div className="col-lg-4">
                <ReactImageMagnify
                  {...{
                    smallImage: {
                      alt: product.name,
                      isFluidWidth: false,
                      src: `http://localhost:5000/api/v1/product/product-photo/${product._id}`,
                      width: 350,
                      height: 500,
                    },
                    largeImage: {
                      src: `http://localhost:5000/api/v1/product/product-photo/${product._id}`,
                      width: 1200,
                      height: 1800,
                    },
                  }}
                />
              </div>
              <div className="col-lg-4">
                <h3 className="cate"> {product.name}</h3>
                <h5 className="cate"> {product.description}</h5>
                <h4 className="cate">Price: {product.price}</h4>
                <h5 className="cate">Category: {category}</h5>
                <p className="cate">Lorem, ipsum dolor sit amet consectetur adipisicing elit. A, minima earum sequi eaque error quisquam quidem repudiandae itaque ipsam. Molestias quod perferendis recusandae amet voluptate sed neque odio molestiae ipsum.</p>
                <p className="cate">Lorem, ipsum dolor sit amet consectetur adipisicing elit. A, minima earum sequi eaque error quisquam quidem repudiandae itaque ipsam. Molestias quod perferendis recusandae amet voluptate sed neque odio molestiae ipsum.</p>
                <button
                  className="btn det-cart ms-0"
                  onClick={() => {
                    setCart([...cart, product]);
                    localStorage.setItem(
                      "cart",
                      JSON.stringify([...cart, product])
                    );
                    toast.success("Item Added to cart successfully");
                  }}
                >
                  Add To Cart
                </button>
              </div>
            </div>
            <div className="row">
              <hr />
              <h1 className="text-center cate">Similar Products</h1>
              {relatedProducts.length < 1 && <p>No related product found </p>}
              <div className="d-flex flex-wrap">
                {relatedProducts.map((p) => (
                  <div className="card m-2" style={{ width: "18rem" }}>
                    <img
                      src={`http://localhost:5000/api/v1/product/product-photo/${p._id}`}
                      className="card-img-top w-100"
                      alt={p.name}
                    />
                    <div className="card-body">
                      <h5 className="card-title kam">{p.name}</h5>
                      <button
                        className="btn detail ms-3"
                        onClick={() => {
                          navigate(`/product/${p.slug}`);
                          toast.success("See Details");
                        }}
                      >
                        View
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ProductDetails;
