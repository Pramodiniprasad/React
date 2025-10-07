import { useState, useEffect } from 'react'
import { useAuth } from '../state/auth'

export default function Profile(){
  const { user, updateAddress, updateProfile, logout } = useAuth()
  const [editing, setEditing] = useState(false)
  const [address, setAddress] = useState(user?.address || '')
  const [name, setName] = useState(user?.name || '')
  const [phone, setPhone] = useState(user?.phone || '')
  const [photo, setPhoto] = useState(user?.photo || `https://placehold.co/120x120/cccccc/000000?text=${user?.email ? user.email[0].toUpperCase() : 'U'}`)

  useEffect(()=>{
    setAddress(user?.address || '')
    setName(user?.name || '')
    setPhone(user?.phone || '')
    setPhoto(user?.photo || `https://placehold.co/120x120/cccccc/000000?text=${user?.email ? user.email[0].toUpperCase() : 'U'}`)
  },[user])

  if(!user) return <p>Please login first</p>

  function logoutAndRedirect(){
    logout()
    window.location.href = '/'
  }

  function saveProfile(){
    updateProfile({name, phone, photo})
    updateAddress(address)
    setEditing(false)
    alert('Profile updated')
  }

  return (
    <div>
      <h2>Profile</h2>
      <div style={{display:'flex',gap:16,alignItems:'flex-start'}}>
        <img src={photo} alt="avatar" style={{width:120,height:120,objectFit:'cover',borderRadius:12}} />
        <div style={{flex:1}}>
          {!editing ? (
            <div>
              <div style={{fontWeight:700,fontSize:18}}>{name || user.email}</div>
              <div style={{color:'var(--muted)'}}>{/* intentionally hide email in header but show here if needed */}</div>
              <div style={{marginTop:8}}>{phone}</div>
              <div style={{marginTop:8,whiteSpace:'pre-wrap'}}>{address}</div>
              <div style={{marginTop:12}}>
                <button className="btn" onClick={()=>setEditing(true)}>Edit</button>
                <button className="btn secondary" onClick={logoutAndRedirect} style={{marginLeft:8}}>Logout</button>
              </div>
            </div>
          ) : (
            <div>
              <div style={{marginBottom:8}}>
                <label style={{display:'block',fontSize:13,color:'var(--muted)'}}>Name</label>
                <input value={name} onChange={e=>setName(e.target.value)} />
              </div>

              <div style={{marginBottom:8}}>
                <label style={{display:'block',fontSize:13,color:'var(--muted)'}}>Phone</label>
                <input value={phone} onChange={e=>setPhone(e.target.value)} />
              </div>

              <div style={{marginBottom:8}}>
                <label style={{display:'block',fontSize:13,color:'var(--muted)'}}>Photo URL</label>
                <input value={photo} onChange={e=>setPhoto(e.target.value)} />
              </div>

              <div>
                <h3>Address</h3>
                <textarea value={address} onChange={e=>setAddress(e.target.value)} />
              </div>

              <div style={{marginTop:12}}>
                <button className="btn" onClick={saveProfile}>Save</button>
                <button className="btn secondary" onClick={()=>setEditing(false)} style={{marginLeft:8}}>Cancel</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
