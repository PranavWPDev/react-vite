import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function PrivateRoute({ allowedRoles = null }) {
  const { token, user } = useSelector(s => s.auth || {})
  if (!token) return <Navigate to="/login" replace />
  if (allowedRoles && user && !allowedRoles.includes(user.role)) return <div className="p-8">Access denied</div>
  return <Outlet />
}
