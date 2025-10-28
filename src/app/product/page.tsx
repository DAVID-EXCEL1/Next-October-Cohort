
import Image from 'next/image'
import React from 'react'
import Products from '.'


const Page = async () => {

    const data = await fetch('https://fakestoreapi.com/products')
    const products = await data.json()
    console.log(products)
    return (
        <div>
            <Products products = {products}/>
        </div>
    )
}

export default Page