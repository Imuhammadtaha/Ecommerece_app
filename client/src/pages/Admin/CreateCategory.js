import React, { useEffect, useState } from "react";
import Layout from "../../components/Layout/Layout";
import AdminMenu from "../../components/Layout/AdminMenu";
import { toast } from "react-toastify";
import axios from "axios";
import CategoryForm from "../../components/Form/CategoryForm";
import {Modal} from 'antd';
const CreateCategory = () => {
  const [categories, setCategories] = useState([]);
  const [name,setName] = useState('');
  const [visible,setVisible] = useState(false);
  const [selected,setSelected] = useState(null);
  const [updatedName,setUpdatedName] = useState('');
  //Handle Form
  const handleSubmit = async(e) => {
    e.preventDefault();
    try {
      const {data} = await axios.post('http://localhost:5000/api/v1/category/create-category',{name});
      if(data?.success){
     await toast.success(`${name} is created successfully`);
        getAllCategory();
      }else{
        toast.error(data?.message)
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong in input form");
      
    }
  };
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
  
  }, []);


  //Update Category
  const handleUpdate = async(e) =>{
    e.preventDefault();
    try {
      const {data} = await axios.put(`http://localhost:5000/api/v1/category/update-category/${selected._id}`,{name:updatedName});
      if(data.success){
        toast.success(`${updatedName} ${data.message}`);
        setSelected(null);
        setUpdatedName("");
        setVisible(false);
        getAllCategory();
      }else{
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Something Went Wrong In Updating Category")
      
    }

  };

  //Delete Category
  const handleDelete = async(pId) =>{
    try {
      const {data} = await axios.delete(`http://localhost:5000/api/v1/category/delete-category/${pId}`);
      if(data.success){
        toast.success(`${updatedName} ${data.message}`);
        
        getAllCategory();
      }else{
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Something Went Wrong In Updating Category")
      
    }

  }





  return (
    <Layout title={"Dashboard - Create Category - MERN Ecommerece App"}>
      <div className="container-fluid m-3 p-3">
        <div className="row">
          <div className="col-md-3">
            <AdminMenu />
          </div>
          <div className="col-md-9">
            <h2>Manage Category</h2>
            <div className="p-3">
              <CategoryForm handleSubmit={handleSubmit} value={name} setValue={setName}/>
            </div>
            <div className="w-75">
              <table
                className="table d-block w-100"
                
              >
                <thead>
                  <tr>
                    <th scope="col" className="w-100">Name</th>
                    <th scope="col">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {categories.map((c) => (
                    <>
                     <tr key={c._id}>
                      <td>{c.name}</td>
                      <td><button type="btn" className="btn btn-primary" onClick={()=>{setVisible(true); setUpdatedName(c.name); setSelected(c)}}>Edit</button></td>
                      <td><button type="btn" className="btn btn-danger" onClick={()=>{handleDelete(c._id)}}>Delete</button></td>
                    </tr>
                      
                    </>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <Modal onCancel={()=>{setVisible(false)}} footer={null} open={visible}>
            <CategoryForm value={updatedName} setValue={setUpdatedName} handleSubmit={handleUpdate}/>
          </Modal>
        </div>
      </div>
    </Layout>
  );
};

export default CreateCategory;
