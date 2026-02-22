 import { createBrowserRouter } from "react-router-dom"
import MainLayout from "../layout/MainLayout"
import HomePage from "../Pages/Homepage"
import AboutPage from "../Pages/AboutPage"
import ContactPage from "../Pages/ContactPage"
import CarDetailsPage from "../Pages/CarDetailsPage"
import InventoryPage from "../Pages/InventoryPage"
import ProdectDetailes from "../Pages/ProdectDetailes"
import NotFound from "../Pages/NotFound"
 
 export const router = createBrowserRouter([
   {path:"/" , element:<MainLayout/> , children:[
    {path:"/" , element :<HomePage/>},
    {path:"/Apout" , element :<AboutPage/>},
    {path:"/Contact" , element :<ContactPage/>},
    {path:"/CarDetailsPage" , element :<CarDetailsPage/>},
    {path:"/InventoryPage" , element :<InventoryPage/>},
    {path:"/prodect-detailes/:id" , element :<ProdectDetailes/>},
    {path:"*" , element :<NotFound/>},
   ]}
  ])