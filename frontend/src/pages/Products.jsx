import React, { useEffect , useState } from 'react'
import { useAppContext } from '../context/AppContext'
import ProductCard from '../components/ProductCard';

const Products = () => {

    const {products , searchQuery , setSearchQuery} = useAppContext();
    const [FilteredProducts, setFilteredProducts] = useState([]);

    useEffect(()=>{
        if(searchQuery.length > 0){
            setFilteredProducts(products.filter((product)=>product.name.toLowerCase().includes(searchQuery.toLowerCase())));
        }else{
            setFilteredProducts(products)
        }
    },[products , searchQuery])

  return (
    <div className='mt-16 flex flex-col'>
        <div className='flex flex-col items-end w-max'>
            <p className='text-2xl font-medium uppercase'>All Products</p>
            <div className='w-[71%] h-0.5 bg-green-700 rounded-full'>

            </div>
        </div>
        <div className='grid sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-6 lg:grid-cols-5 mt-6'>
            {FilteredProducts.filter((product)=>product.inStock).map((item , index)=>(
                <ProductCard key={index} product={item}/> 
            ))}
        </div>
    </div>
  )
}

export default Products