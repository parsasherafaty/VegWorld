import React, { useEffect, useState } from 'react'
import { useAppContext } from '../context/AppContext';
import { dummyOrders } from '../assets/assets';

const Orders = () => {

  const [orders, setOrders] = useState([]);
  const {currency} = useAppContext();

  const fetchOrders = async ()=>{
    setOrders(dummyOrders);
  }

  useEffect(()=>{
    fetchOrders()
  },[])


  return (
    <div className='mt-16 pb-16 pl-5'>
      <div className='flex flex-col items-end w-max mb-8'>
        <p className='text-2xl font-medium uppercase'>My orders</p>
        <div className='w-[70%] h-0.5 bg-green-700 rounded-full'></div>
      </div>
      {orders.map((order , index)=>(
        <div>
          <p>
            <span>orderId : {order._id}</span>
            <span>Payment : {order.paymentType}</span>
            <span>Total Amount : {currency}{order.amount}</span>
          </p>
          {
            order.items.map((item , index)=>(
              <div key={index} className={`relative bg-white text-gray-500/70 border-gray-300 flex flex-col md:flex-row md:items-center justify-between p-4 py-5 md:gap-16 w-full max-w-4xl ${order.items.length !== index + 1 && "border-b"}`}>

                <div className='flex items-center mb-4 md:mb-0'>
                  <div className='bg-green-700/10 rounded-lg'>
                  <img className='w-16 h-16' src={item.product.image[0]} alt="" />
                  </div>
                  <div className='ml-4'>
                  <h2 className='text-xl font-medium text-gray-800'>{item.product.name}</h2>
                  <p>Category : {item.product.category}</p>
                  </div>
                </div>

                <div className='flex flex-col justify-center md:ml-8 mb-4 md:mb-0'>
                  <p>Quantity : {item.quantity || "1"}</p>
                  <p>Status : {item.status}</p>
                  <p>Date : {new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <p className='text-green-700 text-lg font-medium'>Amount : {currency}{item.product.offerPrice * item.quantity}</p>

              </div>
            ))
          }
        </div>
      ))}
    </div>
  )
}

export default Orders