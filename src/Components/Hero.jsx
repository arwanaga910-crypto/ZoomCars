import React from 'react'
import Button from './Button'
import { Link } from 'react-router'

export default function Hero() {
  return (
    
     <section className='hero' id='hero'>
        <div className="container">
          <h1 className='first-heading '>Drive Excellence,
          <br />
          Own Prestige.</h1>
          <h6 className='second-heading'>Experience the perfect blend of 
          <br />
          power, elegance, and innovation.</h6>
          <div className=" justify-content-center align-items-center d-flex gap-5 ">

           <Link to={"/InventoryPage"} ><Button  Name={"Explor Collection"}/></Link> 
           <Link to={"/Contact"} ><Button Name={"Book A Test Drive"}/></Link> 

           
          </div>
        </div>

      </section>
  )
}
