import React, {useState, useEffect} from 'react'
import Layout from '../components/Layout/Layout'
import axios from 'axios';
import { useParams,useNavigate } from 'react-router-dom';
import { toast } from "react-toastify";

import { useCart } from '../context/cart';
const CategoryProduct = () => {
  const params = useParams();
  const [cart, setCart] = useCart();
  const navigate = useNavigate();
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const getProductsByCat = async() => {
    try {
      const { data } = await axios.get(`http://localhost:5000/api/v1/product/product-category/${params.slug}`)
      setProducts(data?.products);
      setCategory(data?.category);
    } catch (error) {

      console.error(error);
      
    }
  };

  useEffect(()=>{
    if(params?.slug) getProductsByCat();
  },[params?.slug])
  return (
    <Layout>
        <img src="/images/b1.jpg" alt="" className="w-100" />
      <div className="container">
        <h1 className='cate mt-3'>{category.name}</h1>
        <div className="row">
        <div className="d-flex flex-wrap ps-3">
            {products.map((p) => (
                
                  <div className="card m-4" style={{ width: "18rem" }}>
                    <img
                      src={`http://localhost:5000/api/v1/product/product-photo/${p._id}`}
                      className="card-img-top"
                      alt={p.name}
                    />
                    <div className="card-body">
                      <h5 className="card-title kam">{p.name}</h5>
                      <p className="card-text">{p.price}</p>
                      <button className="btn detail ms-1" onClick={()=> navigate(`/product/${p.slug}`)}>View</button>
                      {/* <button className="btn cart ms-1"
                         onClick={() => {
                          setCart([...cart, p]);
                          localStorage.setItem('cart', JSON.stringify([...cart,p]))
                          toast.success("Item Added to cart successfully");
                        }}
                      >Add to cart</button> */}
                    </div>
                  </div>
                
              ))}
            </div>
            <div className="m-2 p-3">
              {products && products.length < total && (
                <button className="btn loading" onClick={(e)=> {e.preventDefault();setPage(page + 1);}}>
                  {loading ? "Loading..." : "Load More" }

                </button>
              )}
          
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default CategoryProduct
