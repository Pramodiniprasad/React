import React, { createContext, useContext, useState, useMemo } from 'react'

const CartContext = createContext()

export function CartProvider({children}){
  const [items, setItems] = useState([])

  function addToCart(product){
    setItems(prev=>{
      const found = prev.find(p=>p.id===product.id)
      if(found){
        return prev.map(p=> p.id===product.id ? {...p, qty: p.qty+1} : p)
      }
      return [...prev, {...product, qty:1}]
    })
  }

  function removeFromCart(id){
    setItems(prev=> prev.filter(p=>p.id!==id))
  }

  function decreaseQty(id){
    setItems(prev=>{
      return prev.flatMap(p=>{
        if(p.id!==id) return p
        if(p.qty>1) return {...p, qty: p.qty-1}
        return []
      })
    })
  }

  function clearCart(){
    setItems([])
  }

  const total = useMemo(()=> items.reduce((s,i)=> s + i.price*i.qty,0),[items])

  return (
    <CartContext.Provider value={{items, addToCart, removeFromCart, decreaseQty, clearCart, total}}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart(){
  return useContext(CartContext)
}
