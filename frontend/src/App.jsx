import Navbar from './components/Navbar'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Auth from "./components/Auth"
import {Toaster} from "react-hot-toast"
import Footer from './components/Footer'
import { useAppContext } from './context/AppContext'
import Products from './pages/Products'
import ProductCategory from './pages/ProductCategory'
import ProductDetails from "./pages/ProductDetails"
import Cart from './pages/Cart'
import Address from './pages/Address'
import Orders from './pages/Orders'
import SellerLogin from './components/seller/SellerLogin'
import SellerLayout from './pages/seller/SellerLayout'
import AddProduct from './pages/seller/AddProduct'
import ProductList from "./pages/seller/ProductList"
import ContactUs from './pages/ContactUs'


const App = () => {

  const isSellerPath = useLocation().pathname.includes("seller");
  const {showLogin , isSeller} = useAppContext()

  return (
    <div className='min-h-screen text-gray-700 bg-white'>
      {
        isSellerPath ? null : <Navbar/>
      }
      {
        showLogin ? <Auth/> : null
      }
      <Toaster/>
      <div className={`${isSellerPath ? "" : "px-6 md:px-16 lg:px-24 xl:px-24"}`}>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/products' element={<Products/>}/>
          <Route path='/products/:category' element={<ProductCategory/>}/>
          <Route path='/products/:category/:id' element={<ProductDetails/>}/>
          <Route path='/cart' element={<Cart/>}/>
          <Route path='/add-address' element={<Address/>}/>
          {/* <Route path='/Orders' element={<Orders/>}/> */}
          <Route path='/contact-us' element={<ContactUs/>}/>
          <Route path='/seller' element={isSeller ? <SellerLayout/> : <SellerLogin/>}>
            <Route index element={isSeller ? <AddProduct/> : null}/>
            <Route path='product-list' element={<ProductList/>}/>
            {/* <Route path='orders' element={<Orders/>}/> */}
          </Route>
          
        </Routes>
      </div>
      {!isSellerPath && <Footer/>}
    </div>
  )
}

export default App