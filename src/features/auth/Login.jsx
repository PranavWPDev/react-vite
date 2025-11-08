import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loginUser } from './authSlice'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error } = useSelector(s=>s.auth||{})
  const [email, setEmail] = useState('admin@example.com')
  const [password, setPassword] = useState('password')

  const submit = async (e) => {
    e.preventDefault()
    const res = await dispatch(loginUser({ email, password }))
    if (res.meta.requestStatus === 'fulfilled') navigate('/')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="auth-card">
        <h1 className="text-2xl font-semibold mb-4">Sign in</h1>
        <form onSubmit={submit} className="space-y-4">
          <input className="auth-single" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input className="auth-single" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          <button className="btn btn-primary btn-block" type="submit">Sign In</button>
        </form>
      </div>
    </div>
  )
}
