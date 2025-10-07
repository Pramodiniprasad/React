import React from 'react'
import { useCart } from '../state/cart'
import { formatINR } from '../utils/format'

export default function Cart(){
  const { items, removeFromCart, clearCart, total, addToCart, decreaseQty } = useCart()

  return (
    <div className="layout">
      <div>
        <h2>Your Cart</h2>
        {items.length===0 ? (
          <p>Cart is empty</p>
        ) : (
          <div>
            <div className="cart-list">
              {items.map(it=> (
                <div key={it.id} className="cart-item">
                  <img src={it.image} alt={it.title} />
                  <div style={{flex:1}}>
                    <div style={{fontWeight:600}}>{it.title}</div>
                    <div style={{color:'var(--muted)',fontSize:13}}>{formatINR(it.price)}</div>
                  </div>
                  <div className="qty">
                    <button onClick={()=> decreaseQty(it.id)}>-</button>
                    <div style={{minWidth:26,textAlign:'center'}}>{it.qty}</div>
                    <button onClick={()=> addToCart(it)}>+</button>
                  </div>
                </div>
              ))}
            </div>

            <div style={{marginTop:16}}>
              <p style={{fontWeight:700}}>Total: {formatINR(total)}</p>
              <button className="btn" onClick={()=>alert('Checkout simulated!')}>Checkout</button>
              <button className="btn secondary" onClick={clearCart}>Clear cart</button>
            </div>
          </div>
        )}
      </div>

      <aside className="sidebar">
        <h3>Order summary</h3>
        <p style={{color:'var(--muted)'}}>Items: {items.length}</p>
        <p style={{fontWeight:700}}>Total: {formatINR(total)}</p>
        <div style={{height:12}} />
        <button className="btn">Proceed to Pay</button>
      </aside>
    </div>
  )
}
