import React,{useState,useEffect} from 'react'
import AdminMenu from '../../components/Layout/AdminMenu'
import Layout from '../../components/Layout/Layout'
import axios from 'axios'
import { toast } from "react-toastify";
import { useAuth } from '../../context/auth'
import moment from 'moment'
import { Select } from 'antd';
const {Option} = Select;


const AdminOrders = () => {
    const [status, setStatus] = useState(["Not Process", "Processing", "Shipped", "deliverd", "cancel"])
    const [changeStatus,setChangeStatus] = useState("");
    const [orders, setOrders] = useState([]);
    const [auth, setAuth] = useAuth();
  
    const getOrders = async() => {
      try {
        const { data } = await axios.get("http://localhost:5000/api/v1/auth/all-orders");
        setOrders(data);
      } catch (error) {
        console.error(error);
        
      }
    };
  
    useEffect(()=>{
      if(auth?.token) getOrders();
    },[auth?.token]);

    const handleChange = async(orderId, value)=>{
      try {
        const {data} = await axios.put(`http://localhost:5000/api/v1/auth/order-status/${orderId}`,{status:value});
        getOrders();
      } catch (error) {
        console.error(error);
        
      }
    }
  
  return (
    <Layout title={'All - Orders'}>
        <div className="container-fluid m-3 p-3">
            <div className="row">
                <div className="col-md-3">
                    <AdminMenu/>
                </div>
                <div className="col-md-9">
                    <h1 className='text-center cate'>All Orders</h1>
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
                                <td>
                                  <Select bordered={false} onChange={(value) => handleChange(o._id,value)} defaultValue={o?.status}>
                                    {
                                      status.map((s,i)=>(
                                        <Option key={i} value={s}>
                                          {s}
                                        </Option>
                                      ))
                                    }

                                  </Select>
                                </td>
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
                  <h1 className="card-title kam">{p.name}</h1>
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
export default AdminOrders
