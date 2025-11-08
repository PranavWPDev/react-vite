import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { loginUser as apiLogin, registerUser as apiRegister } from '../../api/authApi'

export const loginUser = createAsyncThunk('auth/login', async (payload, thunkAPI) => {
  const res = await apiLogin(payload)
  if (res.token) localStorage.setItem('token', res.token)
  return res
})

export const registerUser = createAsyncThunk('auth/register', async (payload) => {
  const res = await apiRegister(payload)
  return res
})

const slice = createSlice({
  name: 'auth',
  initialState: { token: localStorage.getItem('token') || null, user: null, loading:false, error:null },
  reducers: {
    logout(state){ state.token = null; state.user = null; localStorage.removeItem('token') },
    setUser(state, action){ state.user = action.payload }
  },
  extraReducers: (builder) => {
    builder.addCase(loginUser.fulfilled, (state, action) => { state.token = action.payload.token; state.error = null })
    builder.addCase(loginUser.rejected, (state, action) => { state.error = action.error.message })
    builder.addCase(registerUser.fulfilled, (state, action) => { state.error = null })
  }
})

export const { logout, setUser } = slice.actions
export default slice.reducer
