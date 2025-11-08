import React from 'react'
import { NavLink } from 'react-router-dom'

export default function DashboardSidebar(){
  return (
    <div>
      <div className="text-xs text-gray-400 uppercase mb-3">Dashboard</div>
      <nav className="flex flex-col gap-2">
        <NavLink to="/candidate/dashboard" className={({isActive})=> isActive ? 'text-indigo-600 font-medium' : 'text-gray-700'}>Overview</NavLink>
        <NavLink to="/candidate/applied" className={({isActive})=> isActive ? 'text-indigo-600 font-medium' : 'text-gray-700'}>Applied</NavLink>
      </nav>
    </div>
  )
}
