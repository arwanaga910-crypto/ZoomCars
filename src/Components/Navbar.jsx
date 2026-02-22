import React from 'react'
import { Link, NavLink } from 'react-router'
import { Flag } from 'lucide-react'
export default function () {
  return (
<nav className="navbar navbar-expand-lg   ">
  <div className="mx-auto">
    
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav gap-3 mx-auto">
        <li className="nav-item">
          <NavLink className="nav-link" to={"/"} >Home</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" to={"/InventoryPage"}>Inventorey</NavLink>
        </li>
       {/* logo */}
       
        <p className=" mx-auto"  >ZoomCars</p>

        {/* logo */}
        <li className="nav-item">
          <NavLink className="nav-link" to={"/Apout"}>Apout Us</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" to={"/Contact"}>Contact</NavLink>
        </li>
      </ul>
    </div>
  </div>
</nav> 
 )
}
