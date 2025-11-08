import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../features/auth/authSlice'

const store = configureStore({
  reducer: { auth: authReducer }
})

if (import.meta.env.DEV) window.store = store

export default store
