

//fetch all voucher list po

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { getAuthHeader } from "../utils/getAuthHeader";
import toast from "react-hot-toast";
export const voucherUrl = `${import.meta.env.VITE_API_URL}/finance/api/vouchers`;
export const paymentUrl = `${import.meta.env.VITE_API_URL}/finance/api/payment/create`;
export const balanceUrl = `${import.meta.env.VITE_API_URL}/finance/api/balance`;

export const fetchReservationVoucherById = createAsyncThunk(
  "finance/fetchReservationVoucherById ",
  async ({ params = {}, reservationId,isPaid = true }, { rejectWithValue }) => {
    try {
      const { page = 0, size = 10 } = params;
      const response = await axios.get(`${voucherUrl}/${reservationId}/${isPaid}`, {
      params: size ? { page, size } : { page },
        headers: getAuthHeader(),
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

//select voucher for payment by po
export const fetchSelectedVouchers = createAsyncThunk(
  "finance/fetchSelectedVouchers",
  async (voucherNo, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${voucherUrl}/selected`, voucherNo,
         {
        
        headers: getAuthHeader(),
      });
      // console.log("Response API",response.data)
     
      return response.data 
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

//payment create for po

export const createPayment = createAsyncThunk(
  "payment/createPayment",
  async (payload, { rejectWithValue }) => {
    try {
      
      const response = await axios.post(`${paymentUrl}`, payload,{
         headers: getAuthHeader(),
      });
       toast.success(response.data.message);
        console.log("Sending payload:", response.data);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data );
    }
  }
);


// fetch balance sheet data

export const fetchBalanceSheet =createAsyncThunk(
  "balance/fetchBalanceSheet",
  async({year,month},{rejectWithValue})=>{
    try{
      const response =await axios.get(`${balanceUrl}/${year}/${month}`,{
        params:{year,month},
        headers: getAuthHeader()
      });
      return response.data;
    }catch(err){
      return rejectWithValue(err.response?.data )
    }
  }
)
const financeSlice = createSlice({
  name: "finance",
  initialState: {
    financeData: [],
    totalItems: 0,
    totalPages: 0,
    currentPage: 1,
    loading: false,
    selectedVouchers: [], // for payment popup
    balanceSheet:{},
    loadingPayment: false,
    paymentData: null,
    error: null,
    initialized: false,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(fetchReservationVoucherById.pending, (state) => {
      state.loading = true;
      state.error = null; 
    })
      .addCase(fetchReservationVoucherById.fulfilled, (state, action) => {
        state.loading = false;
        state.financeData = action.payload.response.contents || [];
       state.totalItems = action.payload.response.totalItems;
        state.totalPages = action.payload.response.totalPages;
        state.currentPage = action.payload.response.currentPage;
        
      })
      .addCase(fetchReservationVoucherById.rejected, ( state,action) => {
        state.loading = false;
        state.error = action.payload;
      })
       // Selected vouchers
      .addCase(fetchSelectedVouchers.pending, (state) => {
        state.loadingPayment = true;
        state.error = null;
      })
      .addCase(fetchSelectedVouchers.fulfilled, (state, action) => {
        state.loadingPayment = false;
        state.selectedVouchers = action.payload.response || [];
      })
      .addCase(fetchSelectedVouchers.rejected, (state, action) => {
        state.loadingPayment = false;
        state.error = action.payload;
      })

      // Create Payment 
       .addCase(createPayment.pending, (state) => {
         state.loading = true;
          state.error = null; 
      })
      .addCase(createPayment.fulfilled, (state, action) => {
        state.loading = false;
        state.paymentData = action.payload;
      })
      .addCase(createPayment.rejected, (state, action) => {
       state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchBalanceSheet.pending,(state)=>{
        state.loading=true;
        state.error=null;
      })
      .addCase(fetchBalanceSheet.fulfilled,(state,action)=>{
        state.loading=false;
        state.balanceSheet=action.payload.response || {}; 
      })
      .addCase(fetchBalanceSheet.rejected,(state,action)=>{
        state.loading =false;
        state.error=action.payload;
      })
  },
});
export default financeSlice.reducer;
