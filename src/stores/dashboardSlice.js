export const dashUrl = `${import.meta.env.VITE_API_URL}/dashboard/api`;

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { getAuthHeader } from "../utils/getAuthHeader";
import toast from "react-hot-toast";
import api from "../services/api";
export const fetchDashboard = createAsyncThunk(
    "dashboard/fetchDashboard",
    async(_,{rejectWithValue})=>{
        try{
            const response =await axios.get(`${dashUrl}`,{
                headers:getAuthHeader()
            })
            return response.data;
        }catch(err){
            return rejectWithValue(err)
        }
    }
)
const dashboardSlice = createSlice({
  name: "dashboard",
  initialState: {
    dashboardList: {},
    loading: false,
    error: null,
    initialized: false,
    // totalPages: 0,
    // totalItems: 0,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder
    .addCase(fetchDashboard.pending,(state)=>{
        state.loading=true;
        state.error=null;
    })
    .addCase(fetchDashboard.fulfilled,(state,action)=>{
        state.loading=false;
        state.dashboardList=action.payload.response || {}
    })
    .addCase(fetchDashboard.rejected,(state,action)=>{
        state.loading=false;
        state.error=action.payload;
    })
  }
});
export default dashboardSlice.reducer;