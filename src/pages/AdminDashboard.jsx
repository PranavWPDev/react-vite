import React, { useEffect, useState } from 'react'
import DashboardLayout from '../components/dashboard/DashboardLayout'
import api from '../api/axiosInstance'

export default function AdminDashboard(){
  const [stats, setStats] = useState({users:0,companies:0,jobs:0})
  useEffect(()=>{ (async ()=>{ try{ const u = await api.get('/admin/users'); const c = await api.get('/admin/companies'); const j = await api.get('/admin/jobs'); setStats({users:u.data?.length??0, companies:c.data?.length??0, jobs:j.data?.length??0}) }catch(e){ console.error(e) } })() },[])
  return (
    <DashboardLayout>
      <div>
        <h1 className="text-2xl font-semibold">Admin Overview</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <div className="p-4 bg-white rounded shadow-sm">Users: {stats.users}</div>
          <div className="p-4 bg-white rounded shadow-sm">Companies: {stats.companies}</div>
          <div className="p-4 bg-white rounded shadow-sm">Jobs: {stats.jobs}</div>
        </div>
      </div>
    </DashboardLayout>
  )
}
