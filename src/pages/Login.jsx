import React, { useState, useEffect } from 'react'
import { useAuth } from '../state/auth'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const { user, login, register, logout } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  useEffect(()=>{
    if(user) navigate('/shop')
  },[user])

  if(user){
    return (
      <div>
        <h2>Welcome, {user.name || user.email}</h2>
        <img src={user.photo || `https://placehold.co/80x80/cccccc/000000?text=${user.email[0]}`} alt="avatar" style={{width:80,height:80,borderRadius:12}} />
        <p style={{margin:0}}>{user.phone}</p>
        <p style={{marginTop:6}}>{user.address}</p>
        <div style={{marginTop:12}}>
          <button onClick={()=>navigate('/profile')}>View profile</button>
          <button onClick={logout} style={{marginLeft:8}}>Logout</button>
        </div>
      </div>
    )
  }

  return (
    <div style={{maxWidth:440,margin:'24px auto',textAlign:'center',padding:20,background:'white',borderRadius:10,boxShadow:'var(--shadow)'}}>
      <h2>Welcome to Shoply</h2>
      <p>Sign up or login to continue shopping</p>

      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
      <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" />

      <div style={{marginTop:12,display:'flex',gap:8,justifyContent:'center'}}>
        <button onClick={()=>login({email, password})} className="btn">Login</button>
        <button onClick={()=>register({email, password, name: email.split('@')[0], phone:'', photo:`https://placehold.co/80x80/cccccc/000000?text=${email[0]}`})} className="btn secondary">Sign up</button>
      </div>
    </div>
  )
}
