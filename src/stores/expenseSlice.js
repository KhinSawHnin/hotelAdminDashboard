export const expenseUrl = `${import.meta.env.VITE_API_URL}/finance/api/expense`;

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { getAuthHeader } from "../utils/getAuthHeader";
import toast from "react-hot-toast";
import api from "../services/api";
export const fetchExpense = createAsyncThunk(
  "expenseList/fetchExpense",
  async ({ page = 0, size = 10,from,to ,type,query}, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${expenseUrl}/list`, {
         params: { page, size ,from,to,type,query},
        headers: getAuthHeader(),
      });
      console.log("response data", response.data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const storeExpense = createAsyncThunk(
  "expense/storeExpense",
  async(expenseData,{rejectWithValue})=>{
    try{
      const response =await axios.post(`${expenseUrl}/create`,
        expenseData,
        {
          headers: getAuthHeader(),
        }
      );
      toast.success(response.data.message);
      return response.data;
    }catch(err){
      toast.error(err.response.message)
      return rejectWithValue(err);
    }
  }
)

//delete expense
export const deleteExpense =createAsyncThunk(
  "expense/deleteExpense",
  async(id,{rejectWithValue})=>{
    try{
      const response = await axios.delete(`${expenseUrl}/delete/${id}`,{
        headers:getAuthHeader()
      });
      toast.success(response.data.message);
      return response.data;
    }catch(err){
      toast.error(err.response.data.message);
      return rejectWithValue(err);
    }
  }
)

//fetch current expense by id
export const fetchExpenseById =createAsyncThunk(
  "expense/fetchExpenseById",
  async(id,{rejectWithValue})=>{
    try{
      const response =await axios.get(`${expenseUrl}/detail/${id}`,{
        headers:getAuthHeader()
      })
      
      return response.data;
    }catch(err){
      return rejectWithValue(err);
    }
  }
)

//update expense 
export const updateExpense =createAsyncThunk(
  "expense/updateExpense",
  async({id,expenseData},{rejectWithValue})=>{
    try{
      const response=await axios.put(`${expenseUrl}/update/${id}`,expenseData,{
        headers:getAuthHeader()
      })
      toast.success(response.data.message);
      return response.data;
    }catch(err){
      toast.error(err.response.data.message);
      return rejectWithValue(err);
    }
  }
)

const expenseSlice = createSlice({
  name: "expense",
  initialState: {
    expenseList: [],
    currentExpense:null,
    loading: false,
    error: null,
    initialized: false,
    totalPages: 0,
    totalItems: 0,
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
        state.error = action.payload;
      })

      //store expense
      .addCase(storeExpense.pending, (state)=>{
        state.loading =true;
        state.error =null;
      })
      .addCase(storeExpense.fulfilled,(state,action)=>{
        state.loading=false;
        state.expenseList =action.payload
      })
      .addCase(storeExpense.rejected,(state,action)=>{
        state.loading=false;
        state.error=action.payload;
      })

      //delete expense
      .addCase(deleteExpense.pending,(state)=>{
        state.loading=true;
        state.error=null;
      })
      .addCase(deleteExpense.fulfilled,(state,action)=>{
        state.loading=false;
        state.expenseList=action.payload;
      })
      .addCase(deleteExpense.rejected,(state,action)=>{
        state.loading=false;
        state.error=action.payload;
      })

      //fetch expense by id
      .addCase(fetchExpenseById.pending,(state)=>{
        state.loading=true;
        state.error=null;
      })
      .addCase(fetchExpenseById.fulfilled,(state,action)=>{
        state.loading=false;
        state.currentExpense=action.payload;
      })
      .addCase(fetchExpenseById.rejected,(state,action)=>{
        state.loading=false;
        state.error=action.payload;
      })

      //update expense
      .addCase(updateExpense.pending,(state)=>{
        state.loading=true;
        state.error=null;
      })
      .addCase(updateExpense.fulfilled,(state,action)=>{
        state.loading=false;
        state.currentExpense=action.payload;
      })
      .addCase(updateExpense.rejected,(state,action)=>{
        state.loading=false;
        state.error =action.payload;
      })
  },
});
export default expenseSlice.reducer;
