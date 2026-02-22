import axios from "axios";
import { useEffect, useState } from "react";
import Card from "./Card";
import { Loader } from "lucide-react";
import Button from "./Button";
import { Link } from "react-router";

export default function ProdectSection() {
  const [prodectArray, setProdectArray] = useState([]);
  const [loading, setLoading] = useState(false);

  
  const [counterProdect, setCounterProdect] = useState(6);

  async function fetchAPI() {
    try {
      setLoading(true);
      const { data } = await axios("https://myfakeapi.com/api/cars");
      console.log(data);
      setProdectArray(data.cars);
      setLoading(false);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchAPI();
  }, []); 

  

  if (!prodectArray || loading) {
    return (
      <div className="load justify-content-center align-items-center d-flex">
        <Loader size={244} color="#5a0014" />
      </div>
    );
  }

  return (
    <div>
      <section className="product">
        <div className="container">
          <h2 className="ex-heading justify-content-center align-items-center d-flex">
            Explore ZoomCars Collection
          </h2>
          <div className="row ">
            {prodectArray.slice(0,counterProdect).map((prd) => {
              return (
                <div className="col-md-6 col-lg-4 mb-4" key={prd.id}>
                  <Card prd={prd} />
                </div>
              );
            })}
          </div>

          <div className="justify-content-center align-items-center d-flex gap-3">
            
            <div className=" text-center mt-4">
              <Button
                Name={"Load More"}
                onClick={() => {setCounterProdect(counterProdect+6)} }
              />
            </div>
          

          <Link
            to={"/InventoryPage"}
            className="justify-content-center align-items-center d-flex mt-3"
          >
            <Button Name={"Explore Inventory"} />
          </Link>

          </div>
 
          
        </div>
      </section>
    </div>
  );
}
