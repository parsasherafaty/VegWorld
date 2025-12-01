import { useEffect, useState } from "react"
import { NavLink } from "react-router-dom"
import {assets} from "../assets/assets"
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";


const Navbar = () => {
    const [open, setOpen] = useState(false);
    const {user , setUser , setShowLogin , navigate , setSearchQuery , searchQuery , getCartAmount , cartCount} = useAppContext();

    useEffect(()=>{
        if(searchQuery.length > 0){
            navigate("/products")
        }
    },[searchQuery])

    const logout = async()=>{
        localStorage.removeItem("token");
        setUser(null);
        toast.success("user logged out")
        navigate("/");
    }


    return (
        <nav className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white relative transition-all">

            <NavLink onClick={()=>setOpen(false)} to="/">
                <img className="h-9" src={assets.logo} alt="logo" />
            </NavLink>
            
            <div className="hidden sm:flex items-center gap-8">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/products">All Products</NavLink>
                <NavLink to="/contact-us">Contact</NavLink>

                <div className="hidden lg:flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-full">
                    <input onChange={(e)=>setSearchQuery(e.target.value)} className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500" type="text" placeholder="Search products" />
                    <img src={assets.search_icon} alt="search" className="w-4 h-4"/>
                </div>

                <div onClick={()=>navigate("/cart")} className="relative cursor-pointer">
                    <img className="w-6 opacity-80" src={assets.nav_cart_icon} alt="" />
                    <button className="absolute -top-2 -right-3 text-xs text-white bg-green-600 w-[18px] h-[18px] rounded-full">{cartCount()}</button>
                </div>

                {
                    !user ? (
                        <button onClick={()=>setShowLogin(true)} className="cursor-pointer px-8 py-2 bg-green-700 hover:bg-green-600 transition text-white rounded-full">
                            Login
                        </button>
                    ) : (
                        <div className="relative group">
                            <img className="w-10" src={assets.profile_icon} alt="" />
                            <ul className="hidden group-hover:block absolute top-10 right-0 bg-white shadow border border-gray-200 py-2.5 w-30 rounded-md text-sm z-40">
                                <li onClick={()=>navigate("/orders")} className="p-1.5 pl-3 hover:bg-green-100 cursor-pointer">My Orders</li>
                                <li onClick={logout} className="p-1.5 pl-3 hover:bg-green-100 cursor-pointer">Logout</li>
                            </ul>
                        </div>
                    )
                }

            </div>

            <div className="flex items-center gap-6 sm:hidden">
                <button onClick={() => open ? setOpen(false) : setOpen(true)} aria-label="Menu">
                {/* Menu Icon SVG */}
                <img className="" src={assets.menu_icon} alt="menu" />
                </button>
                <div onClick={()=>navigate("/cart")} className="relative cursor-pointer">
                    <img className="w-6 opacity-80" src={assets.nav_cart_icon} alt="" />
                    <button className="absolute -top-2 -right-3 text-xs text-white bg-green-600 w-[18px] h-[18px] rounded-full">{cartCount()}</button>
                </div>
            </div>

            {
                open && (
                    <div className={`${open ? 'flex' : 'hidden'} absolute top-[60px] left-0 w-full bg-white shadow-md py-4 flex-col items-start gap-2 px-5 text-sm md:hidden`}>
                        <NavLink to="/" onClick={()=>setOpen(false)}>Home</NavLink>
                        <NavLink to="/products" onClick={()=>setOpen(false)}>All products</NavLink>
                {
                    user ? (
                        <NavLink to="/Orders" onClick={()=>setOpen(false)}>My Orders</NavLink>
                    ) : (
                        <NavLink to="/Contact" onClick={()=>setOpen(false)}>Contact</NavLink>
                    )
                }
                {
                    !user ? (
                        <button onClick={()=>{setOpen(false) ; setShowLogin(true)}} className="cursor-pointer px-6 py-2 mt-2 bg-green-700 hover:bg-green-600 transition text-white rounded-full text-sm">
                            Login
                        </button>
                    ) : (
                        <button onClick={logout} className="cursor-pointer px-6 py-2 mt-2 bg-rose-700 hover:bg-rose-600 transition text-white rounded-full text-sm">
                            Logout
                        </button>
                    )
                }
                    </div>
                )
            }
            

        </nav>
    )
}
export default Navbar