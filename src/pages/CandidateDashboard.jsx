import React, { useEffect, useState } from 'react'
import DashboardLayout from '../components/dashboard/DashboardLayout'
import api from '../api/axiosInstance'

export default function CandidateDashboard(){
  const [profile, setProfile] = useState(null)
  const [applied, setApplied] = useState([])

  useEffect(()=>{ (async ()=>{ try{ const p = await api.get('/candidate/profile'); setProfile(p.data) }catch(e){} try{ const a = await api.get('/candidate/applied'); setApplied(a.data) }catch(e){} })() },[])

  return (
    <DashboardLayout>
      <div>
        <h1 className="text-2xl font-semibold">Hello, {profile?.name ?? 'Candidate'}</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <div className="p-4 bg-white rounded-lg shadow-sm">Applied: {applied.length}</div>
          <div className="p-4 bg-white rounded-lg shadow-sm">Skills: {profile?.skills?.length ?? 0}</div>
          <div className="p-4 bg-white rounded-lg shadow-sm">Resume: {profile?.resumeId ? 'Uploaded':'None'}</div>
        </div>
      </div>
    </DashboardLayout>
  )
}
