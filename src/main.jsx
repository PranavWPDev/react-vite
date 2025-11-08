import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Provider } from 'react-redux'
import store from './app/store'
import './index.css'
import Home from './pages/Home'
import JobsPage from './pages/JobsPage'
import Login from './features/auth/Login'
import Register from './features/auth/Register'
import Navbar from './components/Navbar'
import CandidateDashboard from './pages/CandidateDashboard'
import RecruiterDashboard from './pages/RecruiterDashboard'
import AdminDashboard from './pages/AdminDashboard'
import PrivateRoute from './components/PrivateRoute'

function App(){
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<JobsPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route element={<PrivateRoute allowedRoles={['CANDIDATE','ADMIN']} />}>
            <Route path="/candidate/dashboard" element={<CandidateDashboard />} />
          </Route>

          <Route element={<PrivateRoute allowedRoles={['RECRUITER','ADMIN']} />}>
            <Route path="/employer/dashboard" element={<RecruiterDashboard />} />
          </Route>

          <Route element={<PrivateRoute allowedRoles={['ADMIN']} />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
  )
}

createRoot(document.getElementById('root')).render(<App />)
