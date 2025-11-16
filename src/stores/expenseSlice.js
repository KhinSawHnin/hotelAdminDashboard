export const expenseUrl = `${import.meta.env.VITE_API_URL}/finance/api/expense`;

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { getAuthHeader } from "../utils/getAuthHeader";
import toast from "react-hot-toast";

export const fetchExpense = createAsyncThunk(
  "expenseList/fetchExpense",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${expenseUrl}/list`, {
       
        headers: getAuthHeader(),
      });
      console.log("response data",response.data)
return response.data;
    } catch (error) {
      return rejectWithValue(error);
    }
    
  })

const expenseSlice = createSlice({
  name: "expense",
  initialState: {
    expenseList: [],
    loading: false,
    error: null,
    initialized: false,
    totalPages: 0,
    totalItems: 0
  },
  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(fetchExpense.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchExpense.fulfilled, (state, action) => {
        state.loading = false;
        state.expenseList = action.payload.response.contents || [];
        state.totalItems = action.payload.response.totalItems || 0;
        state.totalPages = action.payload.response.totalPages || 0;
      })
      .addCase(fetchExpense.rejected, (state, action) => {
        state.loading = false;
        state.error=action.payload
    })
  }
})
export default expenseSlice.reducer