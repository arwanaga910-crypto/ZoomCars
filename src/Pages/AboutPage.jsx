import React from 'react'

import { Facebook } from"lucide-react";
import { Instagram } from"lucide-react";
import { Twitter } from"lucide-react";
import { Linkedin } from"lucide-react";
import Button from '../Components/Button';

export default function AboutPage() {
  return (
 <section className="about-us py-5 " id="about">
      <div className="container">
        
        {/* Section Title */}
        <div className="text-center mb-5">
          <h2 className="fw-bold display-5">About Us</h2>
          <p className=" w-75 mx-auto">
            We don’t just sell cars — we deliver experiences. With a passion
            for performance, elegance, and innovation, we bring you a curated
            collection of premium vehicles that redefine driving.
          </p>
        </div>

        {/* Content Box */}
        <div className="row align-items-center g-4">
          
          {/* Left Side Text */}
          <div className=" col-lg-6">
            <div className="side cd p-4 shadow rounded-4  h-100">
              <h4 className="fw-bold mb-3">Drive With Confidence</h4>
              <p className="">
                Owning a car is more than transportation — it’s a statement.
                That’s why we carefully select every vehicle to meet the highest
                standards of quality, safety, and luxury.
              </p>
              <p className="">
                From first consultation to final delivery, our mission is
                simple: provide trust, transparency, and excellence in every
                deal.
              </p>

              <Button Name={"Explore Inventory"}/>
            </div>
          </div>

          {/* Right Side Features */}
          <div className=" col-lg-6">
            <div className="row g-4">
              
              <div className="side col-md-6">
                <div className="cd p-4 text-center shadow-sm rounded-4  h-100">
                  <h5 className="fw-bold">Premium Quality</h5>
                  <p className=" small">
                    Carefully inspected and verified vehicles for top-tier performance.
                  </p>
                </div>
              </div>

              <div className="side col-md-6">
                <div className="cd p-4 text-center shadow-sm rounded-4  h-100">
                  <h5 className="fw-bold">Transparent Pricing</h5>
                  <p className=" small">
                    No hidden fees. Clear, honest, and competitive pricing.
                  </p>
                </div>
              </div>

              <div className="side col-md-12">
                <div className="cd p-4 text-center shadow-sm rounded-4  h-100">
                  <h5 className="fw-bold">Trusted Support</h5>
                  <p className=" small">
                    Our team is here to guide you through every step of your car journey.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
