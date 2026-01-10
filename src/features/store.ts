import { configureStore } from "@reduxjs/toolkit"
import authReducer from "./authSlice"
import repairJobReducer from "./repairJobSlice"

export const store = configureStore({
  reducer: {
    auth: authReducer,
    repairJobs: repairJobReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
