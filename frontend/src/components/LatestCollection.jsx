import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';
import Collection from '../pages/Collection';
import ProductItem from './ProductItem';

const LatestCollection = () => {

    const {products} = useContext(ShopContext);
    const [latestProducts,setLatestProducts] = useState([]);

    useEffect(()=>{
        setLatestProducts(products.slice(0,10));
    },[products])
    
  return (
    <div className='my-10'>
       <div className='text-center py-8 text-3xl'>
         <Title text1={'LATEST'} text2={'COLLECTIONS'}/>
         <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
         Discover our latest collection featuring modern designs, premium quality, and timeless style. 
         From everyday essentials to standout fashion pieces, each product is carefully selected to offer
         the perfect blend of comfort, elegance, and affordability. Refresh your wardrobe with trending 
         styles that help you look and feel your best, no matter the occasion.
         </p>
       </div>

       {/* Rendering Products */}
       <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
        {
            latestProducts.map((item,index)=>(
                <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price}/>
            ))
        }
       </div>
    

    </div>
  )
}

export default LatestCollection