import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import Button from "../Components/Button";
import { Link } from "react-router";

export default function ProdectDetailes() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  console.log(id)

 async function fetchProductDetails() {
  try {
    setLoading(true);
    const { data } = await axios.get(
      "https://myfakeapi.com/api/cars/" + id
    );

    console.log(data);
    setProduct(data.Car); // 👈 ده المهم
  } catch (err) {
    setError(true);
  } finally {
    setLoading(false);
  }
}
  useEffect(() => {
  fetchProductDetails ()
  }, []);

  // 🔄 Loading
  if (loading) {
    return (
      <div className="container text-center mt-5">
        <div className="spinner-border text-dark"></div>
        <p className="mt-3">Loading car details...</p>
      </div>
    );
  }



  // ✅ UI
  return (
    <section className="detailes py-5 ">
      <div className="container">
        <div className="card shadow-lg border-0 rounded-4 overflow-hidden">
          <div className="row g-0">

            {/* Image */}
            <div className="col-md-6">
               <img
               src={`https://loremflickr.com/400/300/mercedes,car?lock=${product?.id}`}
               alt={product?.car}
               className="img-fluid h-100 w-100 object-fit-cover"
               />
            </div>

            {/* Details */}
            <div className=" cardata col-md-6 p-4">
              
              <h2 className=" mb-3">
                <strong>Car Model:</strong>{product.car}
              </h2>

              <h4 className=" mb-4">
                <strong>Price:</strong> {product.price}
              </h4>
               
              <ul className="data list-group list-group-flush mb-4">
                <li className="list-group-item">
                  <strong>Year:</strong> {product.car_model_year}
                </li>
                <li className="list-group-item">
                  <strong>Color:</strong> {product.car_color}
                </li>
                <li className="list-group-item">
                  <strong>VIN:</strong> {product.car_vin}
                </li>
              </ul>

              <div className="">
                 <div className="">
                  <Link to={"/Contact"} ><Button Name={"Contact Dealer"}/></Link>
                   
                  </div>
                 <div  className=""
                  onClick={() => navigate(-1)}>
                    <Button Name={"Go Back"}/> 
                 </div>
                

            
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
