import React from 'react'
import DashboardSidebar from './DashboardSidebar'

export default function DashboardLayout({ children }){
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 flex gap-6">
        <aside className="sidebar hidden lg:block"><DashboardSidebar /></aside>
        <div className="flex-1">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
