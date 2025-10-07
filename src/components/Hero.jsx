import React from 'react'
import { Link } from 'react-router-dom'

export default function Hero(){
  return (
    <div className="hero">
      <h1>Welcome to Shoply</h1>
      <p>Discover curated clothing for Men, Women and Kids. Please sign up or login to start shopping.</p>

      <div style={{display:'flex',justifyContent:'center',gap:12,marginBottom:24}}>
        <Link to="/login" className="btn">Login / Sign up</Link>
      </div>

      <div style={{display:'flex',justifyContent:'center',gap:12,flexWrap:'wrap'}}>
        <img src="https://placehold.co/360x240/FF6B6B/ffffff/png?text=Shopping+Bag" alt="bag" style={{borderRadius:12,boxShadow:'0 10px 30px rgba(0,0,0,0.06)'}} />
        <img src="https://placehold.co/360x240/4D96FF/ffffff/png?text=Clothing" alt="clothing" style={{borderRadius:12,boxShadow:'0 10px 30px rgba(0,0,0,0.06)'}} />
        <img src="https://placehold.co/360x240/6BCB77/ffffff/png?text=Kids" alt="kids" style={{borderRadius:12,boxShadow:'0 10px 30px rgba(0,0,0,0.06)'}} />
      </div>
    </div>
  )
}
