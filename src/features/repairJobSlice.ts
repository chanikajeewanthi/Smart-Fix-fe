import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import API from "../api/api"

interface RepairJobState {
  jobs: any[]
  loading: boolean
  error: string | null
}

const initialState: RepairJobState = {
  jobs: [],
  loading: false,
  error: null,
}

export const fetchRepairJobs = createAsyncThunk("repairJobs/fetch", async (_, thunkAPI) => {
  try {
    const response = await API.get("/repair-jobs")
    return response.data
  } catch (error: any) {
    return thunkAPI.rejectWithValue(error.response.data.message)
  }
})

const repairJobSlice = createSlice({
  name: "repairJobs",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchRepairJobs.pending, (state) => { state.loading = true; })
      .addCase(fetchRepairJobs.fulfilled, (state, action) => { state.loading = false; state.jobs = action.payload; })
      .addCase(fetchRepairJobs.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; })
  }
})

export default repairJobSlice.reducer
