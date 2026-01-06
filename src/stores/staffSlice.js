import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { getAuthHeader } from "../utils/getAuthHeader";
import toast from "react-hot-toast";
import api from "../services/api";
export const staffUrl = `${import.meta.env.VITE_API_URL}/users/api`;

//fetch all staff list

export const fetchStaff = createAsyncThunk(
  "staff/fetchStaff",
  async (params = {}, { rejectWithValue }) => {
    try {
       const { page = 0, size = 10 } = params;
      const response = await axios.get(`${staffUrl}/list`, {
        params: size ? { page, size } : { page },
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

export const deleteStaff = createAsyncThunk(
  "staff/deleteStaff",
  async (id, { rejectWithValue }) => {
    try {
        
      const response = await axios.delete(`${staffUrl}/delete/${id}`, {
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

//fetch by id

export const fetchStaffById = createAsyncThunk(
  "staff/fetchStaffById",
  async (id, { rejectWithValue }) => {
    //  console.log("Staff ID =>", id);
    try {
      const response = await axios.get(`${staffUrl}/detail/${id}`, {
        headers: getAuthHeader(),
      });
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      // toast.error(message);
      return rejectWithValue(message);
    }
  }
);

//update staff

export const updateStaff = createAsyncThunk(
  "staff/updateStaff",
  async ({ id, staffData }, { rejectWithValue }) => {
    try {
      const response = await axios.put(`${staffUrl}/update/${id}`, staffData, {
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

//update change password


export const updateChangePassword = createAsyncThunk(
  "staff/updateChangePassword",
  async ({ passwordData, token,userId }, { rejectWithValue }) => {
    try {
      if (!token) throw new Error("No access token found");

      const response = await axios.put(
        `${staffUrl}/change-password/${userId}`, 
        passwordData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success(response.data.message);
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);


//enable staff
export const toggleStaffEnabled = createAsyncThunk(
  "staff/toggleStaffEnabled",
  async ({ id, enabled }, { rejectWithValue }) => {
    try {
      const action = enabled ? "disable" : "enable";
      const response = await axios.patch(
        `${staffUrl}/${action}/${id}`,
        { enabled: !enabled },
        {
          headers: getAuthHeader(),
        }
      );

      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

//search  staff

export const fetchStaffSearch=createAsyncThunk(
  "staff/fetchStaffSearch",
  async (params = {}, { rejectWithValue }) => {
    try{
    const { page = 0, size, query } = params;
    const requestParams={page};
    if (size) requestParams.size = size;
      if (query) requestParams.query = query;

      const response = await axios.get(query ? `${staffUrl}/search` : `${staffUrl}/list`, {
        params: requestParams,
        headers: getAuthHeader(),
      });

      // console.log("search",response.data)
      return response.data;
    }catch(error){
      return rejectWithValue(error.response.data);

    }
  }
)


const staffSlice = createSlice({
  name: "staff",
  initialState: {
    staffData: [],
    totalItems: 0,
    totalPages: 0,
    currentPage: 1,
    currentStaff: null,
    loading: false,
    error: null,
    initialized: false,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder
      //fetch staff
      .addCase(fetchStaff.pending, (state, action) => {
        state.loading = true;
        state.error = action.payload;
      })
      .addCase(fetchStaff.fulfilled, (state, action) => {
        state.loading = false;
        state.staffData = action.payload.response.contents || [];
        state.totalItems = action.payload.response.totalItems;
        state.totalPages = action.payload.response.totalPages;
        state.currentPage = action.payload.response.currentPage;
        state.page = action.payload.response.page;
      })

      .addCase(fetchStaff.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //create staff
      .addCase(createStaff.pending, (state) => {
       state.loading = true;
      })
      .addCase(createStaff.fulfilled, (state, action) => {
       state.loading = false;
        state.staffData = action.payload;
      })
      .addCase(createStaff.rejected, (state, action) => {
         state.loading = false;
        state.error = action.payload;
      })
      //update the staff

      .addCase(updateStaff.pending, (state, action) => {
         state.loading = true;
        state.error = action.payload;
      })
      .addCase(updateStaff.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.currentStaff = action.payload;

        const updatedStaff = action.payload;
        const idx = state.staffData.findIndex((s) => s.id === updatedStaff.id);
        if (idx !== -1) {
          state.staffData[idx] = updatedStaff;
        }
      })
      .addCase(updateStaff.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error?.message;
      })

       //update the change password

      .addCase(updateChangePassword .pending, (state) => {
         state.loading = true;
        
      })
      .addCase(updateChangePassword .fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.currentStaff = action.payload;

        const updatedChangePassword = action.payload;
        const idx = state.staffData.findIndex((s) => s.id === updatedChangePassword.id);
        if (idx !== -1) {
          state.staffData[idx] = updatedChangePassword;
        }
      })
      .addCase(updateChangePassword .rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error?.message;
      })

      //detail by id the staff
      .addCase(fetchStaffById.pending, (state, action) => {
        state.loading = true;
        state.error = action.payload;
      })
      .addCase(fetchStaffById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentStaff = action.payload.response;
      })
      .addCase(fetchStaffById.rejected, (action, state) => {
        state.loading = false;
        state.error = action.payload;
      })

      //toggle enabled
      .addCase(toggleStaffEnabled.pending, (state, action) => {
         state.loading = true;
        state.error = action.payload;
      })

      .addCase(toggleStaffEnabled.fulfilled, (state, action) => {
        state.loading = false;
        state.currentStaff = action.payload;

        // update in staffData if exists
        const idx = state.staffData.findIndex(
          (s) => s.id === action.payload.id
        );
        if (idx !== -1) state.staffData[idx] = action.payload;
      })
      .addCase(toggleStaffEnabled.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //search staff

      .addCase(fetchStaffSearch.pending, (state, action) => {
        state.loading = true;
        state.error = action.payload;
      })
      .addCase(fetchStaffSearch.fulfilled, (state, action) => {
        state.loading = false;
        state.staffData = action.payload.response.contents || [];
        state.totalItems = action.payload.response.totalItems;
        state.totalPages = action.payload.response.totalPages;
        state.currentPage = action.payload.response.currentPage;
        state.page = action.payload.response.page;
      })
      .addCase(fetchStaffSearch.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //delete the staff

      .addCase(deleteStaff.fulfilled, (state, action) => {
        state.loading = false;
        state.staffData = state.staffData.filter(
          (s) => s.id !== action.meta.arg
        );
      });
  },
});
export default staffSlice.reducer;
