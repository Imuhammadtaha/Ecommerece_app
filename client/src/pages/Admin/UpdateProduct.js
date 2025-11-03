import React, { useState, useEffect } from "react";
import Layout from "../../components/Layout/Layout";
import AdminMenu from "../../components/Layout/AdminMenu";
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate,useParams } from "react-router-dom";
import { Select } from "antd";
const { Option } = Select;


const UpdateProduct = () => {
  const navigate = useNavigate();
  const params = useParams();
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [shipping, setShipping] = useState("");
  const [category, setCategory] = useState("");
  const [photo, setPhoto] = useState(null); // Initialize photo state as null
  const [id,setId] = useState("");

  //Get single Product
    const getSingleProduct = async() =>{
      try {
        const { data } = await axios.get(`http://localhost:5000/api/v1/product/get-product/${params.slug}`);
        setName(data.product.name);
        setId(data.product._id)
        setDescription(data.product.description);
        setPrice(data.product.price);
        setQuantity(data.product.quantity);
        setShipping(data.product.shipping);
        setCategory(data.product.category._id);
      } catch (error) {
        console.error(error);
        toast.error("Errorrr")
        
      }
    };

    useEffect(()=>{
      getSingleProduct();
    },[]);

  // Get all the categories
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
      toast.error("Error Occurred While Fetching Category");
    }
  };

  useEffect(() => {
    getAllCategory();
  }, []);

  // Create Product Function
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData(); // Create a FormData object
      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("quantity", quantity);
      formData.append("category", category);
      formData.append("shipping", shipping);
     photo && formData.append("photo", photo); // Append the photo to FormData

      const { data } = await axios.put( 
        `http://localhost:5000/api/v1/product/update-product/${id}`,
        formData // Send the FormData
      );

      if (data?.success) {
        toast.success("Product Updated Successfully");
        navigate("/dashboard/admin/products");
      } else {
        toast.error(data?.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong in Updating Product");
    }
  };

  // delete A product
  const handleDelete = async() => {
    let answer = window.confirm("Are you sure to delete this product");
    if(!answer) return;
try {
  const { data } = await axios.delete(`http://localhost:5000/api/v1/product/delete-product/${id}`);
  toast.success(data.message);
  navigate('/dashboard/admin/products');
  
} catch (error) {
  console.error(error);
  toast.error("Error Occured While deleting");
  
}
  };

  return (
    <Layout title={"Dashboard - Product Information - MERN Ecommerce App"}>
      <div className="container-fluid m-3 p-3">
        <div className="row">
          <div className="col-md-3">
            <AdminMenu />
          </div>
          <div className="col-md-9">
            <h1>Update Product</h1>
            <form onSubmit={handleUpdate}>
              <div className="m-1">
                <Select
                  bordered={false}
                  placeholder={"Select a category"}
                  size="large"
                  showSearch
                  className="form-select mb-3"
                  onChange={(value) => {
                    setCategory(value);
                  }}
                  value={category}
                >
                  {categories?.map((c) => (
                    <Option key={c._id} value={c._id}>
                      {c.name}
                    </Option>
                  ))}
                </Select>
                <div className="mb-3">
                  <label className="btn btn-outline-secondary col-md-12">
                    {photo ? photo.name : " Upload Photo"}
                    <input
                      type="file"
                      name="photo"
                      accept="image/*"
                      onChange={(e) => setPhoto(e.target.files[0])}
                      hidden
                    />
                  </label>
                </div>
                <div className="mb-3">
                  {photo ? (
                    <div className="text-center">
                      <img
                        src={URL.createObjectURL(photo)}
                        alt="ProductPhoto"
                        height={"300px"}
                        className="img img-responsive"
                      />
                    </div>
                  ):(
                    <div className="text-center">
                      <img
                        src={`http://localhost:5000/api/v1/product/product-photo/${id}`}
                        alt="ProductPhoto"
                        height={"300px"}
                        className="img img-responsive"
                      />
                    </div>
                  )}
                </div>
                <div className="mb-3 w-50">
                  <input
                    type="text"
                    value={name}
                    placeholder="Write a Name"
                    className="form-control mb-3"
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="mb-3 w-50">
                  <textarea
                    type="text"
                    value={description}
                    placeholder="Write a Description"
                    className="form-control mb-3"
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>
                <div className="mb-3 w-50">
                  <input
                    type="text"
                    value={quantity}
                    placeholder="Write a Quantity"
                    className="form-control mb-3"
                    onChange={(e) => setQuantity(e.target.value)}
                  />
                </div>
                <div className="mb-3 w-50">
                  <input
                    type="text"
                    value={price}
                    placeholder="Write a price"
                    className="form-control mb-3"
                    onChange={(e) => setPrice(e.target.value)}
                  />
                </div>
                <div className="mb-3 w-50">
                  <Select
                    bordered={false}
                    placeholder="Select Shipping"
                    size="large"
                    showSearch
                    className="form-select mb-3"
                    onChange={(value) => {
                      setShipping(value);
                    }}
                    value={shipping ? "Yes" : "No"}
                  >
                    <Option value="0">No</Option>
                    <Option value="1">Yes</Option>
                  </Select>
                </div>
                <div className="mb-3">
                  <button className="btn btn-primary" type="submit">
                    UPDATE PRODUCT
                  </button>
                </div>
                
              </div>
            </form>
            <div className="mb-3">
                  <button className="btn btn-danger" onClick={handleDelete} type="btn">
                    DELETE PRODUCT
                  </button>
                </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default UpdateProduct
