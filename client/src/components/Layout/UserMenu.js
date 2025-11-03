import React from 'react'
import {NavLink} from 'react-router-dom'

const UserMenu = () => {
  return (
    <>
         <div className="list-group">
        <h4 className='cate'>Dashboard</h4>
  <NavLink to="/dashboard/user/profile" className="list-group-item list-group-item-action cate">Profile</NavLink>
  <NavLink to="/dashboard/user/orders" className="list-group-item list-group-item-action cate">Orders</NavLink>
  
</div>

    </>
  )
}

export default UserMenu
