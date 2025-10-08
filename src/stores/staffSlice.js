import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { getAuthHeader } from "../utils/getAuthHeader";
import toast from "react-hot-toast";
export const staffUrl = `${import.meta.env.VITE_API_URL}/users/api`;

//fetch all staff list

export const fetchStaff = createAsyncThunk(
  "staff/fetchStaff",
  async ({ page = 0, size = 10 }, { rejectWithValue }) => {
    try {
      
      const response = await axios.get(`${staffUrl}/list`, {
        params: { page, size },
        headers: getAuthHeader(),
        
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

//create new staff
export const createStaff = createAsyncThunk(
  "staff/createStaff",
  async (staffData, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${staffUrl}/register`, staffData, {
        headers: getAuthHeader(),
      });
     

      toast.success(response.data.message);
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);


//delete staff 

export const deleteStaff=createAsyncThunk(
  "staff/deleteStaff",
  async(id,{rejectWithValue})=>{
    try{
      const response=await axios.delete(`${staffUrl}/delete/${id}`,{
      headers: getAuthHeader(),
      })
      toast.success(response.data.message);
      return response.data;
    }catch (error) {
      const message = error.response?.data?.message || error.message;
      toast.error(message);
      return rejectWithValue(message);
    }
  }
)
const staffSlice = createSlice({
  name: "staff",
  initialState: {
    staffData: [],
    loading: false,
    error: null,
    initialized: false,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder
      //fetch staff
      .addCase(fetchStaff.pending, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchStaff.fulfilled, (state, action) => {
        state.loading = false;
        state.staffData = action.payload.response.contents || [];
        state.totalItems = action.payload.response.totalItems;
        state.totalPages = action.payload.response.totalPages;
        state.page = action.payload.response.page;
      })

      .addCase(fetchStaff.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //create staff
      .addCase(createStaff.pending, (state) => {
        state.status = "loading";
      })
      .addCase(createStaff.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.staffData = action.payload;
      })
      .addCase(createStaff.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })

      .addCase(deleteStaff.fulfilled,(state,action)=>{
         state.loading = false;
           state.staffData = state.staffData.filter(
          (s) => s.id !== action.meta.arg
        );
      })
  },
});
export default staffSlice.reducer;
