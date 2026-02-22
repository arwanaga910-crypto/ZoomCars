import React from 'react'
import { Facebook } from"lucide-react";
import { Instagram } from"lucide-react";
import { Twitter } from"lucide-react";
import { Linkedin } from"lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer py-4 ">
  <div className="container m-auto">
    <div className="row text-center ">
      
      {/* About / Brand */}
      <div className="col-md-4 mb-3">
        <h5 className="text-md-start" >ZoomCars</h5>
        <p className="text-md-start">
          Explore, compare, and find your perfect car with ZoomCars. 
          Your trusted car dealer platform.
        </p>
      </div>

      {/* Quick Links */}
      <div className="col-md-4 mb-3">
        <h6 >Quick Links</h6>
        <ul className="list-unstyled">
          <li><a href="/" className="footer-link">Home</a></li>
          <li><a href="/InventoryPage" className="footer-link">Inventory</a></li>
          <li><a href="/Apout" className="footer-link">About Us</a></li>
          <li><a href="/Contact" className="footer-link">Contact</a></li>
        </ul>
      </div>

      {/* Social */}
      <div className="col-md-4 mb-3">
        <h6 className='mb-3'>Follow Us</h6>
        <div className=" justify-content-center align-items-center d-flex gap-3  ">
           <a href=""><Facebook size={30}  /></a> 
           <a href=""><Instagram size={30}  /></a>
           <a href=""><Twitter size={30}  /></a>
           <a href=""><Linkedin size={30} /></a>
          </div>
      </div>
    </div>

    <hr />

    <div className="text-center mt-3">
      <p className=" mb-0">&copy; {new Date().getFullYear()} ZoomCars. All rights reserved.</p>
    </div>
  </div>
</footer>
  )
}
