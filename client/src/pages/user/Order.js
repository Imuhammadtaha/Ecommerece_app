import React,{useState, useEffect} from 'react'
import Layout from '../../components/Layout/Layout'
import UserMenu from '../../components/Layout/UserMenu'
import axios from 'axios'
import { useAuth } from '../../context/auth'
import moment from 'moment'
const Order = () => {

  const [orders, setOrders] = useState([]);
  const [auth, setAuth] = useAuth();

  const getOrders = async() => {
    try {
      const { data } = await axios.get("http://localhost:5000/api/v1/auth/orders");
      setOrders(data);
    } catch (error) {
      console.error(error);
      
    }
  };

  useEffect(()=>{
    if(auth?.token) getOrders();
  },[auth?.token]);

  return (
    <Layout title={'Your Orders - MERN Ecommerece'}>
        <div className="container-fluid m-3 p-3">
            <div className="row">
                <div className="col-md-3">
                <UserMenu/>
                </div>
                <div className="col-md-9">
                    <h1 className='text-center cate'>Your Orders</h1>
                    {orders?.map((o,i)=>{
                      return(
                        <div className="border shadow">
                          <table className='table'>
                            <thead>
                              <tr>
                                <th scope='col' className='cate'>#</th>
                                <th scope='col' className='cate'>Status</th>
                                <th scope='col' className='cate'>Buyers</th>
                                <th scope='col' className='cate'>Orders</th>
                                <th scope='col' className='cate'>Payment</th>
                                <th scope='col' className='cate'>Quantity</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td className='cate'>{i + 1}</td>
                                <td className='cate'>{o?.status}</td>
                                <td className='cate'>{o?.buyer?.name}</td>
                                <td className='cate'>{moment(o?.createdAt).fromNow()}</td>
                                <td className='cate'>{o?.payment.success ? "Paid" : "Not Paid"}</td>
                                <td className='cate'>{o?.products?.length}</td>

                              </tr>
                            </tbody>

                          </table>
                          <div className="container">
                          {o?.products?.map((p,i) => (
              <div className="row card flex-row mb-3">
                <div className="col-md-4">
                  <img
                    src={`http://localhost:5000/api/v1/product/product-photo/${p._id}`}
                    className="card-img-top"
                    alt={p.name}
                  />
                </div>

                <div className="col-md-8">
                  <h2 className="card-title kam">{p.name}</h2>
                  <p className="card-text cate">{p.description}</p>
                  <p className="card-text cate">Price: {p.price}</p>
                 
                </div>
              </div>
            ))}
                          </div>

                        </div>
                      )
                    })}

                </div>
            </div>

        </div>
      
    </Layout>
  )
}

export default Order
