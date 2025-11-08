import React, { useEffect, useState } from 'react'
import DashboardLayout from '../components/dashboard/DashboardLayout'
import api from '../api/axiosInstance'

export default function RecruiterDashboard(){
  const [jobs, setJobs] = useState([])
  useEffect(()=>{ (async ()=>{ try{ const r = await api.get('/employer/jobs'); setJobs(r.data ?? []) }catch(e){ console.error(e) } })() },[])
  return (
    <DashboardLayout>
      <div>
        <h1 className="text-2xl font-semibold">Employer Dashboard</h1>
        <div className="mt-4 space-y-3">
          {jobs.map(j => <div key={j.id} className="p-3 bg-white rounded shadow-sm">{j.title}</div>)}
        </div>
      </div>
    </DashboardLayout>
  )
}
