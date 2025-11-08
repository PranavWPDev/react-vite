import React, { useEffect, useState } from 'react'
import api from '../api/axiosInstance'
import JobCard from '../components/JobCard'
import { Link } from 'react-router-dom'

export default function Home(){
  const [jobs, setJobs] = useState([])
  const [companies, setCompanies] = useState([])

  useEffect(()=>{
    (async ()=>{
      try{
        const r = await api.get('/jobs')
        const content = r.data?.content ?? r.data ?? []
        setJobs(content)
      }catch(e){ console.error(e) }
      try{
        const rc = await api.get('/admin/companies').catch(()=>({data:[]}))
        setCompanies(rc.data ?? [])
      }catch(e){ console.error(e) }
    })()
  },[])

  return (
    <main>
      <section className="bg-gradient-to-br from-blue-50 to-indigo-50 py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-3">Find a job that suits your skills</h1>
          <p className="text-gray-600 mb-6">Explore opportunities from leading companies</p>
        </div>
      </section>

      <section className="py-12 container mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">Featured Jobs</h2>
          <Link to="/jobs" className="text-blue-600">View all →</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {jobs.slice(0,6).map(j => <JobCard key={j.id} job={j} />)}
        </div>
      </section>

      <section className="py-12 container mx-auto px-4 bg-gray-50 rounded-lg">
        <h2 className="text-2xl font-semibold mb-4">Top Companies</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {companies.slice(0,8).map(c => (
            <div key={c.id} className="p-4 bg-white rounded-lg shadow-sm">
              <div className="font-medium">{c.name}</div>
              <div className="text-sm text-gray-500">{c.location}</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
