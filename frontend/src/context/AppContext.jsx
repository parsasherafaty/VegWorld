import { createContext, useContext, useEffect, useState } from "react";
import {useNavigate} from "react-router-dom"
import toast from "react-hot-toast";
import axios from "axios";
import { VITE_BACKEND_URL } from "../tools/local";

axios.defaults.withCredentials = true;     // to have cookie in api
axios.defaults.baseURL = VITE_BACKEND_URL;  // now all requests go for this url

export const AppContext = createContext();

export const AppContextProvider = ({children})=>{
    const currency = "$"
    const navigate = useNavigate();
    const [user, setUser] = useState(false);
    const [isSeller, setIsSeller] = useState(false);
    const [showLogin, setShowLogin] = useState(false);
    const [products, setProducts] = useState([]);
    const [cartItems, setCartItems] = useState({});
    const [searchQuery, setSearchQuery] = useState({});
    const [address, setAddress] = useState([]);

    const fetchSellerStatus = async ()=>{
        try {
            const sellerToken = localStorage.getItem("sellerToken");
            if(sellerToken){
                setIsSeller(true);
            }else{
                setIsSeller(false);
            }
        } catch (error) {
            console.log(error);
            setIsSeller(false);
        }
    }

    const fetchUserStatus = async ()=>{
        try {
            const token = localStorage.getItem("token");
            const {data} = await axios.get("/api/user/is-auth", { headers: { token } });
            if(token && data.success){
                setUser(data.user);
                setCartItems(data.user.cartItems)
            }else{
                setUser(null)
            }
        } catch (error) {
            console.log(error)
        }
    }

    const fetchProducts = async()=>{
        try {
            const {data} = await axios.get("/api/product/list");
            if(data.success){
                setProducts(data.products)
            }else{
                toast.error("data didn't recive");
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    }

    const addToCart = (itemId)=>{
        let cartData = structuredClone(cartItems);
        if(cartData[itemId]){
            cartData[itemId] += 1;
        }else{
            cartData[itemId] = 1
        }
        setCartItems(cartData);
        toast.success("Added to cart")
    }

    const updateCart = (itemId,quantity)=>{
        let cartData = structuredClone(cartItems);
        cartData[itemId] = quantity;
        setCartItems(cartData);
        toast.success("Cart updated")
    }

    const removeFromCart = (itemId)=>{
        let cartData = structuredClone(cartItems);
        if(cartData[itemId]){
            cartData[itemId] -= 1;
            if(cartData[itemId] === 0){
                delete cartData[itemId];
            }
        }
        toast.success("Removed from cart");
        setCartItems(cartData)
    }

    const cartCount = ()=>{
        let totalCount = 0;
        for(const item in cartItems){
            totalCount += cartItems[item]
        }
        return totalCount;
    }

    const getCartAmount = ()=>{
        let totalAmount = 0;
        for(const items in cartItems){
            let itemInfo = products.find((product)=>product._id === items);
            if(cartItems[items] > 0){
                totalAmount += itemInfo.offerPrice * cartItems[items]
            }
        }
        return Math.floor(totalAmount * 100) / 100
    }

    useEffect(()=>{
        fetchUserStatus();
        fetchSellerStatus();
        fetchProducts();
    },[]);

    useEffect(()=>{ 
        const updateCart = async ()=>{
            try {
                const {data} = await axios.post("/api/cart/update" , {cartItems} , {headers : {token : localStorage.getItem("token")}});
                if(!data.success){
                    toast.error(data.message)
                }
            } catch (error) {
                console.log(error);
                toast.error(error.message)
            }
        }
        if(user){
            updateCart();
        }
    },[cartItems])

    const value = {
        user,
        setUser,
        navigate,
        isSeller,
        setIsSeller,
        showLogin,
        setShowLogin,
        currency,
        cartItems,
        setCartItems,
        products,
        addToCart,
        updateCart,
        removeFromCart,
        searchQuery,
        setSearchQuery,
        getCartAmount,
        cartCount,
        axios,
        fetchProducts,
        address,
        setAddress
    }

    return <AppContext.Provider value={value}>
        {children}
    </AppContext.Provider>
}

export const useAppContext = ()=>{
    return useContext(AppContext);
}