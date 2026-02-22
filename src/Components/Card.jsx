import React from "react";
import Button from "./Button";
import { Link } from "react-router";

export default function Card({ prd }) {
  return (
    <div>
      <div className="card car-card h-100">
        <img
          src={`https://loremflickr.com/400/300/mercedes,car?lock=${prd.id}`}
          className="card-img-top car-img"
          alt={prd.car}
        />

        <div className="card-body d-flex flex-column">
          <h5 className="card-title fw-bold text-brand">
            {prd.car} {prd.car_model}
          </h5>

          <p className="text-muted small mb-2">
            {prd.car_model_year} • {prd.car_color}
          </p>

          <h6 className="fw-bold price mb-2">{prd.price}</h6>

          <span
            className={`status-badge mb-3 ${
              prd.availability ? "available" : "not-available"
            }`}
          >
            {prd.availability ? "Available" : "Not Available"}
          </span>

          <Link to={"/prodect-detailes/"+prd.id}><Button Name={"View Car"} /></Link>

          
        </div>
      </div>
    </div>
  );
}
