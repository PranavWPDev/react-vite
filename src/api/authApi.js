import api from './axiosInstance'

export const loginUser = async (payload) => {
  const r = await api.post('/auth/login', payload)
  return r.data
}

export const registerUser = async (payload) => {
  const r = await api.post('/auth/register', payload)
  return r.data
}
