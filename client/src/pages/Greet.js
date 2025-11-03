import React, { useState, useEffect, Component } from "react";
import Layout from "../components/Layout/Layout";
import axios from "axios";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import OwlCarousel from "react-owl-carousel";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";

const Greet = () => {
  const navigate = useNavigate()
  const options = {
    loop: false,
    margin: 10,
    autoplay: true,
    responsiveClass: true,
    dots: false,
    responsive: {
      0: {
        items: 1,
      },
      600: {
        items: 3,
      },
      1000: {
        items: 4,
      },
    },
  };
  const [photo, setPhoto] = useState("");
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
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
  
  useEffect(() => {
     getAllProducts();
     //eslint-disable-next-line
  }, []);


  useEffect(() => {
    const fetchBannerImage = async () => {
      try {
        // Replace with the actual banner ID
        const { data } = await axios.get(
          `http://localhost:5000/api/v1/product/get-banner`
        );
        // Assuming 'data.banner[0].photo.data.data' contains the image data
        const imageData = data.banner[0].photo.data.data;
        
        // Convert the byte array to a base64 string
        const base64Image = btoa(
          new Uint8Array(imageData).reduce(
            (data, byte) => data + String.fromCharCode(byte),
            ""
            )
            );
            
            // console.log(data.banner[0]._id);
            // console.log(data.banner[1]._id);
        setPhoto(`data:image/jpeg;base64,${base64Image}`);
      } catch (error) {
        console.error(error);
        toast.error("Something went wrong while fetching the image");
      }
    };

    fetchBannerImage();
  }, []);

  return (
    <Layout title={'CYPRESS VINE MERN ECOMMERECE STORE'}>
      <div id="carouselExample" className="carousel slide">
        <div className="carousel-inner">
          <div className="carousel-item active">
            {photo && (
              <img
                src={photo} // Set the base64 image data as the source
                alt="ProductPhoto"
                className="img img-responsive d-block w-100"
              />
            )}
          </div>
        </div>
      </div>

      

      <div className="container-fluid p-3">
        <h3 className="cate text-center">DISCOVE YOUR STYLE</h3>
        <div className="row my-2">
          <div className="col-lg-4 mb-3">
            <div className="inner">
              <div className="text">
                <div className="wrapper">
                  <div className="image">
                    <h5 className="img-text">BE CONFIDENT</h5>
                   <Link to={'/products'}>
                       <img src="/images/p1.jpg" className="w-100" alt="" />
                   </Link> 
                   
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 mb-3">
          <div className="inner">
              <div className="text">
                <div className="wrapper">
                  <div className="image">
                    <h5 className="img-text">ELEGANT</h5>
                   <Link to={'/products'}>

                    <img src="/images/p5.jpg" className="w-100" alt="" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 mb-3">
          <div className="inner">
              <div className="text">
                <div className="wrapper">
                  <div className="image">
                    <h5 className="img-text">CLASSIC</h5>
                   <Link to={'/products'}>

                    <img src="/images/p3.jpg" className="w-100" alt="" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row my-4">
          <div className="col-lg-4 mb-3">
          <div className="inner">
              <div className="text">
                <div className="wrapper">
                  <div className="image">
                    <h5 className="img-text">EMBROIDERED</h5>
                   <Link to={'/products'}>

                    <img src="/images/p6.jpg" className="w-100" alt="" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 mb-3">
          <div className="inner">
              <div className="text">
                <div className="wrapper">
                  <div className="image">
                    <h5 className="img-text">MUGHAL ERA</h5>
                   <Link to={'/products'}>

                    <img src="/images/p7.jpg" className="w-100" alt="" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 mb-3">
          <div className="inner">
              <div className="text">
                <div className="wrapper">
                  <div className="image">
                    <h5 className="img-text">CHARM</h5>
                   <Link to={'/products'}>

                    <img src="/images/p8.jpg" className="w-100" alt="" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row my-4">
          <div className="col-lg-4 mb-3">
          <div className="inner">
              <div className="text">
                <div className="wrapper">
                  <div className="image">
                    <h5 className="img-text">FREE</h5>
                   <Link to={'/products'}>

                    <img src="/images/p9.jpg" className="w-100" alt="" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 mb-3">
          <div className="inner">
              <div className="text">
                <div className="wrapper">
                  <div className="image">
                    <h5 className="img-text">READY</h5>
                   <Link to={'/products'}>

                    <img src="/images/p10.jpg" className="w-100" alt="" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 mb-3">
          <div className="inner">
              <div className="text">
                <div className="wrapper">
                  <div className="image">
                    <h5 className="img-text">KIDS</h5>
                   <Link to={'/products'}>

                    <img src="/images/p12.jpg" className="w-100" alt="" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
         <div className="container-fluid ps-5">
        <h3 className="cate text-center">LIKED BY MANY</h3>

         <OwlCarousel className="owl-theme mt-4" {...options}>
     
     {products.map((p) => (
     <div className="item">
                 <div key={p._id} className="card m-0 me-0" style={{ width: "18rem", borderRadius:"0%" }}>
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
                    
                   </div>
                 </div>
     </div>
               ))}
  
        </OwlCarousel>
         </div>
        </div>
        
      </div>
      <div className="container-fluid mb-2">
          <img src="/images/b2.webp" className="d-bloc w-100" alt="" />
        </div>
        <div className="container-fluid ps-5">
        <h3 className="cate text-center">
        From Casual to Formal: All in One Place
          </h3>

        <OwlCarousel className="owl-theme mt-4" {...options}>
     
     {products.map((p) => (
     <div className="item">
                 <div key={p._id} className="card m-0 me-0" style={{ width: "18rem", borderRadius:"0%" }}>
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
                    
                   </div>
                 </div>
     </div>
               ))}
  
        </OwlCarousel>
        </div>
    </Layout>
  );
};

export default Greet;
