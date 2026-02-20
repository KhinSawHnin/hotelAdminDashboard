//fetch all voucher list po

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { getAuthHeader } from "../utils/getAuthHeader";
import toast from "react-hot-toast";
export const voucherUrl = `${import.meta.env.VITE_API_URL}/finance/api`;
export const paymentUrl = `${
  import.meta.env.VITE_API_URL
}/finance/api/payment/create`;
import api from "../services/api";
import axios from "axios";
export const balanceUrl = `${import.meta.env.VITE_API_URL}/finance/api`;
export const pricingUrl = `${import.meta.env.VITE_API_URL}/pricing/api`;

//unpaid voucher list po
export const fetchReservationVoucherById = createAsyncThunk(
  "finance/fetchReservationVoucherById ",
  async ({ id, page = 0, size = 10 }, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${voucherUrl}/vouchers/${id}/false`, {
        params: { page, size },
        headers: getAuthHeader(),
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

// Fetch Paid payment list po
export const fetchPaymentListById = createAsyncThunk(
  "finance/fetchPaymentListById",
  async ({ reservationId, page = 0, size = 10 }, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${voucherUrl}/payment/list/${reservationId}`,
        {
          params: { page, size },
          headers: getAuthHeader(),
        },
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);

//daily voucher select  for payment   by po
export const fetchSelectedVouchers = createAsyncThunk(
  "finance/fetchSelectedVouchers",
  async (voucherNo, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${voucherUrl}/vouchers/selected`,
        voucherNo,
        {
          headers: getAuthHeader(),
        },
      );
      // console.log("Response axios",response.data)

      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

//payment create by po

export const createPayment = createAsyncThunk(
  "payment/createPayment",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${paymentUrl}`, payload, {
        headers: getAuthHeader(),
      });
      toast.success(response.data.message);

      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data);
    }
  },
);

//create add for voucher by po

export const addVoucher = createAsyncThunk(
  "finance/addVoucher",
  async (voucherData, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${voucherUrl}/vouchers`, voucherData, {
        headers: getAuthHeader(),
      });
      toast.success(response.data.message);
      //  console.log("Sending payload:", response.data);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data);
    }
  },
);

//detail for voucher by po
export const fetchVoucherById = createAsyncThunk(
  "finance/fetchVoucherById",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${voucherUrl}/detail/${id}`, {
        headers: getAuthHeader(),
      });
      toast.success(response.data.message);
      console.log("Sending payload:", response.data);
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      toast.error(message);
      return rejectWithValue(message);
    }
  },
);

//update for voucher by po

export const updateVoucher = createAsyncThunk(
  "finance/updateVoucher",
  async ({ voucherNo, voucherData }, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `${voucherUrl}/vouchers/update/${voucherNo}`,
        voucherData,
        {
          headers: getAuthHeader(),
        },
      );

      toast.success(response.data.message);
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      toast.error(message);
      return rejectWithValue(message);
    }
  },
);

//create pricing list for po
export const createPricingRule = createAsyncThunk(
  "finance/createPricingRule",
  async (priceData, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${pricingUrl}/add-rule`, priceData, {
        headers: getAuthHeader(),
      });
      toast.success(response.data.message);
      return response.data;
    } catch (error) {
      const message = error.response?.message || error.message;
      toast.error(message);
      return rejectWithValue(message);
    }
  },
);

//delete pricing list for po

export const deletePricingRule = createAsyncThunk(
  "finance/deletePricingRule",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.delete(`${pricingUrl}/delete-rule/${id}`, {
        headers: getAuthHeader(),
      });
      toast.success(response.data.message);
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      toast.error(message);
      return rejectWithValue(message);
    }
  },
);

// pricing list for po
export const fetchPricingRuleList = createAsyncThunk(
  "finance/fetchPricingRuleList",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${pricingUrl}/rule-list`, {
        headers: getAuthHeader(),
      });

      return response.data;
    } catch (error) {
      const message = error.response?.message || error.message;
      toast.error(message);
      return rejectWithValue(message);
    }
  },
);
// pricing get amount for po

export const fetchPricingAmount = createAsyncThunk(
  "finance/fetchPricingAmount",
  async ({ roomType, stayType, noOfGuests, hours }, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${pricingUrl}/get-amount`, {
        params: {
          roomType,
          stayType,
          guests: noOfGuests,
          hours,
        },
      });
      // console.log("API Payload:", { roomType, stayType, guests: noOfGuests, hours });
      return response.data;
    } catch (error) {
      const message = error.response?.message || error.message;
      toast.error(message);
      return rejectWithValue(message);
    }
  },
);

// pricing detail for po

export const fetchPricingById = createAsyncThunk(
  "finance/fetchPricingById",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${pricingUrl}/rule/${id}`, {
        headers: getAuthHeader(),
      });
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      // toast.error(message);
      return rejectWithValue(message);
    }
  },
);

// pricing edit for po

export const updatePricingList = createAsyncThunk(
  "finance/updatePricingList",
  async ({ id, pricingData }, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `${pricingUrl}/update-rule/${id}`,
        pricingData,
        {
          headers: getAuthHeader(),
        },
      );
      toast.success(response.data.message);
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      toast.error(message);
      return rejectWithValue(message);
    }
  },
);

// fetch balance sheet data

export const fetchBalanceSheet = createAsyncThunk(
  "balance/fetchBalanceSheet",
  async ({ from, to }, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${balanceUrl}/balance`,
        {
          params:{from,to},
          headers: getAuthHeader(),
        },
      );
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data);
    }
  },
);

//create deposit refund
export const storeRefund = createAsyncThunk(
  "refund/storeRefund",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${balanceUrl}/refund/deposit/${id}`,
        data,
        {
          headers: getAuthHeader(),
        },
      );
      toast.success(response.data.message);
      return response.data;
    } catch (err) {
      toast.error(err.response.data.message);
      return rejectWithValue(err);
    }
  },
);

//create payment refund
export const storePaymentRefund = createAsyncThunk(
  "paymentRefund/storePaymentRefund",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${balanceUrl}/refund/payment/${id}`,
        data,
        {
          headers: getAuthHeader(),
        },
      );
      toast.success(response.data.message);
      return response.data;
    } catch (err) {
      toast.error(err.response.data.message);
      return rejectWithValue(err);
    }
  },
);
//fetch refund list
export const fetchRefundList = createAsyncThunk(
  "refund/fetchRefundList",
  async ({ page = 0, size = 10 ,from,to,type,query}, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${balanceUrl}/refund/list`, {
        params: { page, size,from,to,type,query },
        headers: getAuthHeader(),
      });
      return response.data;
    } catch (err) {
      return rejectWithValue(err);
    }
  },
);

export const balanceReport =createAsyncThunk(
  "newBalanceReport/balanceReport",
  async ({from,to},{rejectWithValue})=>{
    try{
      const response =await axios.get(`${balanceUrl}/balance/report`,{
        params :{from,to},
        headers: getAuthHeader(),
      });
      return response.data;
    }catch(err){
      return rejectWithValue(err);
    }
  }
)
const financeSlice = createSlice({
  name: "finance",
  initialState: {
    financeData: [], //po
    pricingData: [], //po
    pricingAmountData: null, //po
    currentVoucher: null, //po
    currentPricingList: null, //po
    refundList: [],
    totalItems: 0,
    totalPages: 0,
    currentPage: 1,
    loading: false,
    selectedVouchers: [], // for payment popup
    balanceSheet: {},
    balanceReport:{},
    loadingPayment: false,
    paymentData: null,
    error: null,
    initialized: false,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder

      //fetch pricing list po
      .addCase(fetchPricingRuleList.pending, (state, action) => {
        state.loading = true;
        state.error = action.payload;
      })

      .addCase(fetchPricingRuleList.fulfilled, (state, action) => {
        state.loading = false;
        state.pricingData = action.payload?.response || [];
        // console.log("pricingData list", state.pricingData);
      })
      .addCase(fetchPricingRuleList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //create ricing list po
      .addCase(createPricingRule.pending, (state) => {
        state.loading = true;
      })
      .addCase(createPricingRule.fulfilled, (state, action) => {
        state.loading = false;
        state.pricingData = action.payload;
      })
      .addCase(createPricingRule.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //delete ricing list po
      .addCase(deletePricingRule.fulfilled, (state, action) => {
        state.loading = false;
        state.pricingData = state.pricingData.filter(
          (s) => s.id !== action.meta.arg,
        );
      })
      //po pricing amount

      .addCase(fetchPricingAmount.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPricingAmount.fulfilled, (state, action) => {
        state.loading = false;
        state.pricingAmountData = action.payload;
        // console.log("pricingAmount", state.pricingAmountData);
      })
      .addCase(fetchPricingAmount.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //pricing detail po
      .addCase(fetchPricingById.pending, (state, action) => {
        state.loading = true;
        state.error = action.payload;
      })
      .addCase(fetchPricingById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentPricingList = action.payload.response;
      })
      .addCase(fetchPricingById.rejected, (action, state) => {
        state.loading = false;
        state.error = action.payload;
      })
      //pricing update po

      .addCase(updatePricingList.pending, (state, action) => {
        state.loading = true;
        state.error = action.payload;
      })
      .addCase(updatePricingList.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.currentPricingList = action.payload;

        const updatedPricingList = action.payload;
        const idx = state.pricingData.findIndex(
          (s) => s.id === updatedPricingList.id,
        );
        if (idx !== -1) {
          state.pricingData[idx] = updatedPricingList;
        }
      })
      .addCase(updatePricingList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error?.message;
      })
      //po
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
      .addCase(fetchReservationVoucherById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //po payment

      .addCase(fetchPaymentListById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPaymentListById.fulfilled, (state, action) => {
        state.loading = false;
        state.financeData = action.payload.response.contents || [];
        state.totalItems = action.payload.response.totalItems;
        state.totalPages = action.payload.response.totalPages;
        state.currentPage = action.payload.response.currentPage;
      })
      .addCase(fetchPaymentListById.rejected, (state, action) => {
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

      // Add Voucher
      .addCase(addVoucher.pending, (state) => {
        state.loading = true;
      })
      .addCase(addVoucher.fulfilled, (state, action) => {
        state.loading = false;
        state.financeData = action.payload;
      })
      .addCase(addVoucher.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //update the Voucher

      .addCase(updateVoucher.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateVoucher.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.currentVoucher = action.payload;

        const updatedVoucher = action.payload;

        const idx = state.financeData.findIndex(
          (v) => v.voucherNo === updatedVoucher.voucherNo,
        );
        if (idx !== -1) {
          state.financeData[idx] = updatedVoucher;
        }
      })
      .addCase(updateVoucher.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error?.message;
      })

      //detail by id the voucher
      .addCase(fetchVoucherById.pending, (state, action) => {
        state.loading = true;
        state.error = action.payload;
      })
      .addCase(fetchVoucherById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentVoucher = action.payload.response;
      })
      .addCase(fetchVoucherById.rejected, (action, state) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchBalanceSheet.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBalanceSheet.fulfilled, (state, action) => {
        state.loading = false;
        state.balanceSheet = action.payload.response || {};
      })
      .addCase(fetchBalanceSheet.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // store refund
      .addCase(storeRefund.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(storeRefund.fulfilled, (state, action) => {
        state.loading = false;
        state.refundList = action.payload;
      })
      .addCase(storeRefund.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //store payment refund
      .addCase(storePaymentRefund.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(storePaymentRefund.fulfilled, (state, action) => {
        state.loading = false;
        state.refundList = action.payload;
      })
      .addCase(storePaymentRefund.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //fetch refund
      .addCase(fetchRefundList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRefundList.fulfilled, (state, action) => {
        state.loading = false;
        state.refundList = action.payload.response.contents || [];
        state.totalItems = action.payload.response.totalItems;
        state.totalPages = action.payload.response.totalPages;
      })

      //balance report
      .addCase(balanceReport.pending, (state)=>{
        state.loading=true;
        state.error=null;
      })
      .addCase(balanceReport.fulfilled,(state,action)=>{
        state.loading=false;
        state.balanceReport=action.payload.response;
      })
      .addCase(balanceReport.rejected,(state,action)=>{
        state.loading=false;
        state.error=action.payload
      })
  },
});
export default financeSlice.reducer;
