"use client"
import { ProductsType } from '@/type'
import React, { useState, useEffect } from 'react'
import styles from './Products.module.css'
import Loader from '@/components/Loader'

type Props = {
    products: ProductsType[]
}

const Products = ({ products }: Props) => {
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (products) {
            setLoading(false)
        }
    }, [products])

    if (loading) {
        return <Loader />
    }

    if (!products || products.length === 0) {
        return <div className={styles.empty}>No products available</div>
    }

    return (
        <section className={styles.productsGrid}>
            {products.map((product) => (
                <article 
                    key={product.id || product.title} 
                    className={styles.productCard}
                >
                    <div className={styles.imageWrapper}>
                        <img 
                            src={product.image} 
                            alt={product.title}
                            className={styles.productImage}
                            loading="lazy"
                        />
                    </div>
                    <div className={styles.productInfo}>
                        <h2 className={styles.productTitle}>{product.title}</h2>
                        <p className={styles.productDescription}>{product.description}</p>
                        <p className={styles.productPrice}>
                            ${product.price.toFixed(2)}
                        </p>
                    </div>
                </article>
            ))}
        </section>
    )
}

export default Products