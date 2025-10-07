import React, { useState } from 'react'
import products from '../utils/products'
import { useCart } from '../state/cart'
import { formatINR } from '../utils/format'

export default function Shop(){
  const { addToCart } = useCart()
  const [query, setQuery] = useState('')

  const filtered = products.filter(p=>{
    const q = query.trim().toLowerCase()
    if(!q) return true
    return p.title.toLowerCase().includes(q) || p.gender.toLowerCase().includes(q)
  })

  return (
    <div className="layout">
      <div>
        <h2>Shop</h2>
        <div style={{marginBottom:12}}>
          <input placeholder="Search products or gender (Men/Women/Kids)" value={query} onChange={e=>setQuery(e.target.value)} style={{width:'100%',padding:10,borderRadius:8,border:'1px solid #e6eefc'}} />
        </div>
        <div className="grid">
          {filtered.map(p=> (
            <div key={p.id} className="card">
              <img src={p.image} alt={p.title} />
              <h3>{p.title}</h3>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                <div className="price">{formatINR(p.price)}</div>
                <div style={{color:'var(--muted)',fontSize:13}}>{p.gender}</div>
              </div>
              <div className="actions">
                <button className="btn small" onClick={()=>addToCart(p)}>Add to cart</button>
                <button className="btn secondary small" onClick={()=>alert(p.title)}>Quick view</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <aside className="sidebar">
        <h3>Categories</h3>
        <ul style={{paddingLeft:18,color:'var(--muted)'}}>
          <li>Clothing</li>
          <li>Men</li>
          <li>Women</li>
          <li>Kids</li>
        </ul>
      </aside>
    </div>
  )
}
