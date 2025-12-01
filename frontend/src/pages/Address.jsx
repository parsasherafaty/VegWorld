import { useState } from 'react'
import { assets } from '../assets/assets'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'

const InputField = (({type , placeholder , name , handleChange , address})=>{
    return <input className='w-full px-2 py-2.5 border border-gray-500/30 rounded outline-none text-gray-500 focus:border-green-700 transition' type={type} placeholder={placeholder} onChange={handleChange} value={address.name} required={name === "zipcode" ? false : true}/>
})

const Address = () => {

    const {navigate , setAddress} = useAppContext();
    const [newAddress, setnewAddress] = useState({
        firstName : "",
        lastName : "",
        email : "",
        street : "",
        city : "",
        state : "",
        zipcode : "",
        country : "",
        phone : ""
    })

    const handleChange = (e)=>{
        const {name , value} = e.target;
        setnewAddress((prevAddress)=>({...prevAddress , [name] : value}));
    }

    const onSubmitHandler = async (e)=>{
        e.preventDefault();
        try {
            setAddress(prev=>[...prev , newAddress]);
            console.log(newAddress)
        } catch (error) {
            toast.error(error.message);
        }
    }
    

  return (
    <div className='mt-16 pb-16'>
        <p className='text-2xl kmd:text-3xl text-gray-500'>Add Shipping <span className='font-semibold text-green-700'>Address</span></p>
        <div className='flex flex-col-reverse md:flex-row justify-between mt-10'>
            <div className='flex-1 max-w-md'>
                <form action="" onSubmit={onSubmitHandler} className='space-y-3 mt-6 text-sm'>
                    <div className='grid grid-cols-2 gap-4'>
                        <InputField handleChange={handleChange} address={newAddress} name="firstName" type="text" placeholder="First Name"/>
                        <InputField handleChange={handleChange} address={newAddress} name="lastName" type="text" placeholder="Last Name"/>
                    </div>

                    <InputField handleChange={handleChange} address={newAddress} name="email" type="text" placeholder="Email"/>
                    <InputField handleChange={handleChange} address={newAddress} name="street" type="text" placeholder="Street"/>

                    <div className='grid grid-cols-2 gap-4'>
                        <InputField handleChange={handleChange} address={newAddress} name="city" type="text" placeholder="City"/>
                        <InputField handleChange={handleChange} address={newAddress} name="state" type="text" placeholder="State"/>
                    </div>

                    <div className='grid grid-cols-2 gap-4'>
                        <InputField handleChange={handleChange} address={newAddress} name="zipcode" type="number" placeholder="Zip Code"/>
                        <InputField handleChange={handleChange} address={newAddress} name="country" type="text" placeholder="Country"/>
                    </div>

                    <InputField handleChange={handleChange} address={newAddress} name="phone" type="text" placeholder="Phone"/>

                    <button className='w-full mt-6 bg-green-700 text-white py-3 hover:bg-green-600 transition cursor-pointer uppercase' type="">
                        Save address
                    </button>
                </form>
            </div>
            <img className='md:mr-16 mb-16 md:mt-0' src={assets.add_address_image} alt="" />
        </div>
    </div>
  )
}

export default Address