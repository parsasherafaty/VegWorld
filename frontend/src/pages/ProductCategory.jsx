import { useAppContext } from '../context/AppContext'
import { useParams } from 'react-router-dom';
import { categories } from '../assets/assets';
import ProductCard from '../components/ProductCard';
import { useEffect, useState } from 'react';

const ProductCategory = () => {
    const {products} = useAppContext();
    const {category} = useParams();
    const [filteredProducts, setfilteredProducts] = useState([]);

    const searchCategory = categories.find((item)=>item.path.toLowerCase() === category);

    useEffect(()=>{
        if(products.length > 0){
            setfilteredProducts(products?.filter((product)=>product.category.toLowerCase() === category));
        }
        console.log(filteredProducts)
    },[products])
  return (
    <div className='mt-16'>
        {searchCategory && (
            <div className='flex flex-col items-end w-max'>
                <p>{searchCategory.text.toLowerCase()}</p>
                <div className='w-16 h-0.5 bg-green-700 rounded-full'>
                    
                </div>
            </div>
        )}
        {filteredProducts.length > 0 ? (
            <div className='grid sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-6 lg:grid-cols-5 mt-6'>
                {filteredProducts.map((item)=>(
                    <ProductCard key={item._id} product={item}/>
                ))}
            </div>
        ) : (
            <div className='flex h-[60vh] justify-center items-center'>
                <p className='text-2xl font-medium text-green-700'>No products found in this category.</p>
            </div>
        )}
    </div>
  )
}

export default ProductCategory