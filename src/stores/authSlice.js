import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import axios from "axios";
import toast from "react-hot-toast";
const apiUrl=`${import.meta.env.VITE_API_URL}/users/api`;
export const login=createAsyncThunk(
  "auth/login",async(formData,{rejectWithValue})=>{
    try{
      const response =await axios.post(`${apiUrl}/signin`,formData);
       
      localStorage.setItem("authData",JSON.stringify(response.data));
      toast.success(response.data.message)
      // console.log("response",response.data)
      return response.data;
    } catch (error) {
      toast.error(error.response.data.message)
      return rejectWithValue(error.response.data);
    }

  })
  const authSlice = createSlice({
  name: "auth",
  initialState: {
    authData:{},
    loading: false,
    error: null,
    initialized: false,
   
  },
  reducers: {
    logout: (state) => {
      state.authData=null,
      localStorage.removeItem("authData")
      state.error = null;
      state.loading = false;
      state.initialized = true;
    },
    updateAccessToken: (state, action) => {
      state.accessToken = action.payload;
      localStorage.setItem("accessToken", action.payload);
    },
},extraReducers:(builder)=>{
  builder

    .addCase(login.pending,(state)=>{
      state.loading=true;
      state.error=null;
    })
    .addCase(login.fulfilled,(state,action)=>{
      state.loading=false;
      state.authData=action.payload;
    })
    .addCase(login.rejected,(state,action)=>{
      state.loading=false;
      state.error=action.payload;
    })
  }});
  export const {logout}=authSlice.actions;
  export default authSlice.reducer;