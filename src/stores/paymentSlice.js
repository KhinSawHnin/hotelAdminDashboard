export const paymentUrl = `${import.meta.env.VITE_API_URL}/finance/api/payment`;
import axios from "axios";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { getAuthHeader } from "../utils/getAuthHeader";
import toast from "react-hot-toast";
import api from "../services/api";
export const fetchPayment = createAsyncThunk(
  "paymentList/fetchPayment",
  async ({ page = 0, size = 10,from,to,type,query }, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${paymentUrl}/list`, {
         params: { page, size,from,to,type,query },
        headers: getAuthHeader(),
      });
      console.log("response data",response.data)
      return response.data;
    } catch (error) {
      return rejectWithValue(error);
    }
    
  })

// payment detail
export const fetchPaymentDetail = createAsyncThunk(
  "paymentDetail/fetchPaymentDetail",
  async ({ id }, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${paymentUrl}/details/${id}`, {
         headers: getAuthHeader(),
      })
      return response.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
)

// expedia update 
export const updateExpedia = createAsyncThunk(
  "expedia/UpdateExpedia",
  async ({ id, expedia }, { rejectWithValue }) => {
    try {
      const response = await axios.put(`${paymentUrl}/update/${id}`, expedia, {
        headers: getAuthHeader()
      })
      toast.success(response.data.message)
      return response.data;
    } catch (error) {
      toast.error(error.response.data.message)
      return rejectWithValue(error)
    }
  }
)
const paymentSlice = createSlice({
  name: "payment",
  initialState: {
    paymentList: [],
    currentPayment: [],
    expedia:{},
    loading: false,
    error: null,
    initialized: false,
    totalPages: 0,
    totalItems:0
  },
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchPayment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPayment.fulfilled, (state, action) => {
        state.loading = false;
        state.paymentList = action.payload.response.contents || [];
        state.totalPages = action.payload.response.totalPages || 0;
        state.totalItems = action.payload.response.totalItems || 0;
      })
      .addCase(fetchPayment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload
      })
    
    //fetch payment detail
      .addCase(fetchPaymentDetail.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPaymentDetail.fulfilled, (state, action) => {
        state.loading = false;
        state.currentPayment=action.payload.response || {}
      })
      .addCase(fetchPaymentDetail.rejected, (state, action) => {
        state.loading = false;
        state.error =action.payload
      })
    // expedia update
      .addCase(updateExpedia.pending, (state) => {
        state.loading = true;
        state.error = null;
    })
      .addCase(updateExpedia.fulfilled, (state, action) => {
        state.loading = false;
        state.expedia= action.payload
      })
      .addCase(updateExpedia.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
    })
  }
})
export default paymentSlice.reducer;