

//fetch all voucher list

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { getAuthHeader } from "../utils/getAuthHeader";
export const voucherUrl = `${import.meta.env.VITE_API_URL}/vouchers/api`;

export const fetchReservationVoucherById = createAsyncThunk(
  "finance/fetchReservationVoucherById ",
  async ({ page = 0, size = 10, reservationId }, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${voucherUrl}/${reservationId}`, {
        params: { page, size },
        headers: getAuthHeader(),
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const financeSlice = createSlice({
  name: "finance",
  initialState: {
    financeData: [],
    loading: false,
    error: null,
    initialized: false,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(fetchReservationVoucherById.pending, (state, action) => {
        state.loading = true;
        state.error = action.payload;
      })
      .addCase(fetchReservationVoucherById.fulfilled, (state, action) => {
        state.loading = false;
        state.financeData = action.payload.response.contents;
      })
      .addCase(fetchReservationVoucherById.rejected, (action, state) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});
export default financeSlice.reducer;
