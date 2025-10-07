import React from 'react'
import { Routes, Route, Link, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Cart from './pages/Cart'
import Login from './pages/Login'
import Profile from './pages/Profile'
import { useCart } from './state/cart'
import { useAuth } from './state/auth'
import Hero from './components/Hero'

export default function App(){
  const { items } = useCart()
  const { user } = useAuth()
  const count = items.reduce((s,i)=> s + i.qty,0)

  // If no user, show only hero (plain screen) without header
  if(!user){
    return (
      <div className="app">
        <main className="container">
          <Hero />
        </main>
        <Link to="/login" className="floating-login">Login / Sign up</Link>
      </div>
    )
  }

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <div className="logo">S</div>
          <div>
            <div style={{fontWeight:700}}>Shoply</div>
            <div style={{fontSize:12,opacity:0.85}}>Frontend demo</div>
          </div>
        </div>

        <div className="nav">
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/profile">{user.name || user.email}</Link>
          <Link to="/cart">Cart ({count})</Link>
        </div>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/shop" replace />} />
          <Route path="/shop" element={<Shop/>} />
          <Route path="/cart" element={<Cart/>} />
          <Route path="/profile" element={<Profile/>} />
        </Routes>
      </main>

      <footer className="footer">Built with ❤️ — Demo frontend only</footer>
    </div>
  )
}
