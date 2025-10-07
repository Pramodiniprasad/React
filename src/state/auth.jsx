import React, { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

const STORAGE_KEY = 'simple_shop_users'

function loadUsers(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY)
    if(!raw) return {users:[], current:null}
    const parsed = JSON.parse(raw)
    return {users: parsed.users || [], current: parsed.current || null}
  }catch(e){
    return {users:[], current:null}
  }
}

export function AuthProvider({children}){
  const [state, setState] = useState(()=>{
    const data = loadUsers()
    return {user: data.current || null, users: data.users || []}
  })

  function persist(users, current){
    localStorage.setItem(STORAGE_KEY, JSON.stringify({users, current}))
  }

  function register(credentials){
    const exists = state.users.find(u=>u.email===credentials.email)
    if(exists) return alert('User exists')
    const newUser = {...credentials, address: ''}
    const users = [...state.users, newUser]
    setState({users, user: newUser})
    persist(users, newUser)
  }

  function login(credentials){
    const user = state.users.find(u=>u.email===credentials.email && u.password===credentials.password)
    if(!user) return alert('Invalid')
    setState(prev=> ({...prev, user}))
    persist(state.users, user)
  }

  function logout(){
    setState(prev=> ({...prev, user:null}))
    persist(state.users, null)
  }

  function updateAddress(address){
    if(!state.user) return
    const users = state.users.map(u=> u.email===state.user.email ? {...u, address} : u)
    const user = {...state.user, address}
    setState({users, user})
    persist(users, user)
  }

  function updateProfile({name, phone, photo}){
    if(!state.user) return
    const users = state.users.map(u=> u.email===state.user.email ? {...u, name, phone, photo} : u)
    const user = {...state.user, name, phone, photo}
    setState({users, user})
    persist(users, user)
  }

  return (
    <AuthContext.Provider value={{...state, register, login, logout, updateAddress, updateProfile}}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(){
  return useContext(AuthContext)
}
