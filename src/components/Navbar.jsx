import React, { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../features/auth/authSlice'

export default function Navbar(){
  const dispatch = useDispatch()
  const { token, user } = useSelector(s => s.auth || {})
  const role = user?.role ?? null
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(()=>{ const onScroll=()=>setScrolled(window.scrollY>10); window.addEventListener('scroll', onScroll); return ()=>window.removeEventListener('scroll', onScroll) },[])

  return (
    <header className={'navbar ' + (scrolled? 'navbar-scrolled':'')}>
      <div className="container mx-auto px-4 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-9 h-9 bg-gradient-to-br from-indigo-600 to-blue-500 rounded-lg flex items-center justify-center text-white font-semibold text-lg">J</div>
          <span className="text-lg font-semibold text-gray-800">Jobpilot</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/" className={({isActive})=> 'nav-item ' + (isActive?'active':'')}>Home</NavLink>
          <NavLink to="/jobs" className={({isActive})=> 'nav-item ' + (isActive?'active':'')}>Find Jobs</NavLink>
          <NavLink to="/companies" className={({isActive})=> 'nav-item ' + (isActive?'active':'')}>Companies</NavLink>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {!token ? (
            <>
              <Link to="/login" className="btn btn-outline">Sign In</Link>
              <Link to="/register" className="btn btn-primary">Create Account</Link>
            </>
          ) : (
            <>
              <Link to={role==='RECRUITER'?'/employer/dashboard': role==='ADMIN'?'/admin/dashboard':'/candidate/dashboard'} className="btn btn-primary">Dashboard</Link>
              <button onClick={()=>dispatch(logout())} className="btn btn-outline">Logout</button>
            </>
          )}
        </div>

        <button className="md:hidden p-2" onClick={()=>setOpen(!open)}>
          <svg className="w-6 h-6 text-gray-700" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d={open? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t">
          <nav className="px-4 py-3 space-y-2">
            <Link to="/" className="block py-2">Home</Link>
            <Link to="/jobs" className="block py-2">Find Jobs</Link>
            <Link to="/companies" className="block py-2">Companies</Link>
            {!token ? (
              <>
                <Link to="/login" className="block py-2">Sign In</Link>
                <Link to="/register" className="block py-2">Create Account</Link>
              </>
            ) : (
              <>
                <Link to="/candidate/dashboard" className="block py-2">Dashboard</Link>
                <button onClick={()=>dispatch(logout())} className="block text-left py-2 text-red-600">Logout</button>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
