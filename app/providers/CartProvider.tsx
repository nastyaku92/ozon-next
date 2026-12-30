'use client'

import { ReactNode, createContext, useContext, useState } from "react";
import { CartContextType } from "../models/cart-context.model";
import { CartItem } from "../models/cart-item.model";
import { Product } from "../models/product.model";


const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
}

export default function CartProvider({ children }: { children: ReactNode }) {

    const [isOpen, setIsOpen] = useState<boolean>(false)
    const [cartItems, setCartItems] = useState<CartItem[]>([])

    const addToCart = (product: Product) => {

        setCartItems(prev => {
            const findProduct = cartItems.find(item => item.id === product.id)
            if (findProduct) {

                return prev.map(p => p.id === findProduct.id ? { ...p, count: p.count + 1 } : p)

                // prev.map(p => {
                //     if (p.id === findProduct.id) {
                //         p.count++
                //     }

                //     return p
                // })

            } else {
                return [...prev, { ...product, count: 1 }]
            }
        })

        /* setCartItems(prev => {
           const existingItem = prev.find(item => item.id === product.id)
           if (existingItem) { 
               return prev.map(item => item.id === product.id ? { ...existingItem, count: existingItem.count + 1 } : item)
           } else {
               return [...prev, { ...product, count: 1 }]
           }
       })  */

        // setCartItems([{ ...product, count: 1 }])
    }

    const removeFromCart = (product: Product) => {


        setCartItems(prev => {

            const findProduct = cartItems.find(item => item.id === product.id)
            if (findProduct) {
                if (findProduct.count > 1) {
                   return prev.map(item => item.id === findProduct.id ? { ...item, count: item.count - 1 } : item)
                } else {
                    return prev.filter(item => item.id !== product.id)                    
                }
            } else {
                return prev
            }
        })
    }

    return (
        <CartContext.Provider value={{ isOpen, cartItems, setIsOpen, addToCart, removeFromCart }}>
            {children}
        </CartContext.Provider>
    )
}