import React, { useEffect, useState } from 'react'
import api from '../api/axiosInstance'
import JobCard from '../components/JobCard'

export default function JobsPage(){
  const [jobs, setJobs] = useState([])
  useEffect(()=>{
    (async ()=>{
      try{
        const r = await api.get('/jobs')
        setJobs(r.data?.content ?? r.data ?? [])
      }catch(e){ console.error(e) }
    })()
  },[])
  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold mb-4">Jobs</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {jobs.map(j => <JobCard key={j.id} job={j} />)}
      </div>
    </main>
  )
}
