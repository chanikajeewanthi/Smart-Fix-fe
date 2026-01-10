import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import API from "../api/api"

interface AuthState {
  user: any | null
  token: string | null
  loading: boolean
  error: string | null
}

const initialState: AuthState = {
  user: null,
  token: localStorage.getItem("token"),
  loading: false,
  error: null,
}

export const loginUser = createAsyncThunk(
  "auth/login",
  async ({ email, password }: { email: string; password: string }, thunkAPI) => {
    try {
      const response = await API.post("/auth/login", { email, password })
      localStorage.setItem("token", response.data.token)
      return response.data.user
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response.data.message)
    }
  }
)

export const registerUser = createAsyncThunk(
  "auth/register",
  async ({ name, email, password, role }: any, thunkAPI) => {
    try {
      const response = await API.post("/auth/register", { name, email, password, role })
      localStorage.setItem("token", response.data.token)
      return response.data.user
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response.data.message)
    }
  }
)

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: { logout: (state) => { state.user = null; state.token = null; localStorage.removeItem("token")

   } },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(loginUser.fulfilled, (state, action) => { state.loading = false; state.user = action.payload; })
      .addCase(loginUser.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; })
      .addCase(registerUser.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(registerUser.fulfilled, (state, action) => { state.loading = false; state.user = action.payload; })
      .addCase(registerUser.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; })
  }
})

export const { logout } = authSlice.actions
export default authSlice.reducer
