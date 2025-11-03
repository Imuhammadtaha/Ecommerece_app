import React from 'react'
import { NavLink } from "react-router-dom";

const AdminMenu = () => {
  return (
    <>
    <div className="list-group">
        <h4 className='cate'>Admin Pannel</h4>
  <NavLink to="/dashboard/admin/create-category" className="list-group-item list-group-item-action cate">Create Category</NavLink>
  <NavLink to="/dashboard/admin/create-product" className="list-group-item list-group-item-action cate">Create Product</NavLink>
  <NavLink to="/dashboard/admin/create-poster" className="list-group-item list-group-item-action cate">Create Poster</NavLink>
  <NavLink to="/dashboard/admin/products" className="list-group-item list-group-item-action cate">Products</NavLink>
  <NavLink to="/dashboard/admin/orders" className="list-group-item list-group-item-action cate">Orders</NavLink>
  <NavLink to="/dashboard/admin/users" className="list-group-item list-group-item-action cate">Users</NavLink>
</div>

      
    </>
  )
}

export default AdminMenu
