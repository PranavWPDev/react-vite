import React from 'react'
import { Link } from 'react-router-dom'

export default function JobCard({ job }) {
  return (
    <div className="p-4 bg-white rounded-xl border hover:shadow-md transition">
      <div className="font-medium text-lg">{job.title || job.name}</div>
      <div className="text-sm text-gray-500">{job.companyName || job.company?.name}</div>
      <div className="flex items-center justify-between mt-3">
        <span className="text-sm text-gray-600">{job.location || 'Remote'}</span>
        <Link to={`/jobs/${job.id}`} className="btn btn-outline btn-sm">View</Link>
      </div>
    </div>
  )
}
