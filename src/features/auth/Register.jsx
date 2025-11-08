import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { registerUser } from './authSlice'
import { useNavigate } from 'react-router-dom'

export default function Register(){
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    await dispatch(registerUser({ fullName, email, password }))
    navigate('/login')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="auth-card">
        <h1 className="text-2xl font-semibold mb-4">Create account</h1>
        <form onSubmit={submit} className="space-y-4">
          <input className="auth-single" placeholder="Full name" value={fullName} onChange={e=>setFullName(e.target.value)} />
          <input className="auth-single" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input className="auth-single" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          <button className="btn btn-primary btn-block" type="submit">Create Account</button>
        </form>
      </div>
    </div>
  )
}
