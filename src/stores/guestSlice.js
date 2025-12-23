import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { getAuthHeader } from "../utils/getAuthHeader";
import toast from "react-hot-toast";
export const guestUrl = `${import.meta.env.VITE_API_URL}/guests/api`;

export const guestRecordUrl = `${
  import.meta.env.VITE_API_URL
}/guest-records/api/list`;

//fetch all guest list

export const fetchGuest = createAsyncThunk(
  "guest/fetchGuest",
  async ({ page = 0, size = 10 }, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${guestUrl}/list`, {
        params: { page, size },
        headers: getAuthHeader(),
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

//create new guess

export const createGuest = createAsyncThunk(
  "guest/createGuest",
  async (guestData, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${guestUrl}/register`, guestData, {
        headers: getAuthHeader(),
      });
      toast.success(response.data.message);
      return response.date;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

//search guest

export const searchGuest = createAsyncThunk(
  "guest/searchGuest",
  async (params = {}, { rejectWithValue }) => {
    try {
      const { query } = params;
      const requestParams = {};
      if (query) requestParams.query = query;

      const response = await axios.get(`${guestUrl}/search`, {
        params: requestParams,
        headers: getAuthHeader(),
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

//delete guest

export const deleteGuest = createAsyncThunk(
  "guest/deleteGuest",

  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.delete(`${guestUrl}/delete/${id}`, {

        headers: getAuthHeader(),
      });
      toast.success(response.data.message);
      console.log("responsr",response.data)
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

//fetch by ID
export const fetchGuestById = createAsyncThunk(
  "guest/fetchGuestById",

  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${guestUrl}/detail/${id}`, {
        headers: getAuthHeader(),
      });

      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;

      return rejectWithValue(message);
    }
  }
);

//update guest

export const updateGuest = createAsyncThunk(
  "guest/updateGuest",
  async ({ id, guestData }, { rejectWithValue }) => {
    try {
      const response = await axios.put(`${guestUrl}/update/${id}`, guestData, {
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

//fetch current guest

export const fetchCurrentGuestAll = createAsyncThunk(
  "guest/fetchCurrentGuestAll",
  async ({ page = 0, size = 10 }, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${guestRecordUrl}/all`, {
        params: { page, size },
        headers: getAuthHeader(),
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

//fetch Record guest

export const fetchRecordGuestAll = createAsyncThunk(
  "guest/fetchRecordGuestAll",
  async ({ page = 0, size = 10 }, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${guestRecordUrl}/current`, {
        params: { page, size },
        headers: getAuthHeader(),
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

//guest status

export const fetchChangeStatusGuest = createAsyncThunk(
  "guest/fetchChangeStatusGuest",
  async ({ id, status, page = 0, size = 10 }, { rejectWithValue }) => {
    try {
      const action =
        status === "GOOD"
          ? "GOOD"
          : status === "WARNING"
          ? "WARNING"
          : "BLACKLIST";
      // console.log("status raw:", status); // user input
      // console.log("action mapped:", action);
      const response = await axios.put(
        `${guestUrl}/change-status/${id}/${action}`,
        null,
        {
          params: { page, size },
          headers: getAuthHeader(),
        }
      );
      // console.log("status result is response", response.data);
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

const guestSlice = createSlice({
  name: "guest",
  initialState: {
    guestData: [],
    currentGuestData: [],
    recordGuestData: [],
    totalItems: 0,
    totalPages: 0,
    currentPage: 1,
    currentGuest: null,
    loading: false,
    error: null,
    initialized: false,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder

      //fetch guest
      .addCase(fetchGuest.pending, (state, action) => {
        state.loading = true;
        state.error = action.payload;
      })

      .addCase(fetchGuest.fulfilled, (state, action) => {
        state.loading = false;
        state.guestData = action.payload.response.contents || [];
        state.totalItems = action.payload.response.totalItems;
        state.totalPages = action.payload.response.totalPages;
        state.currentPage = action.payload.response.currentPage;
        state.page = action.payload.response.page;
      })
      .addCase(fetchGuest.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //create guest

      .addCase(createGuest.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(createGuest.fulfilled, (state, action) => {
        state.loading = false;
        state.guestData = action.payload;
      })
      .addCase(createGuest.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //search guest
      .addCase(searchGuest.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchGuest.fulfilled, (state, action) => {
        state.loading = false;
        state.guestData = action.payload.response?.contents || [];
      })

      .addCase(searchGuest.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //detail by id
      .addCase(fetchGuestById.pending, (state, action) => {
        state.loading = true;
        state.error = action.payload || action.error?.message;
      })

      .addCase(fetchGuestById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentGuest = action.payload.response;
      })
      .addCase(fetchGuestById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //update guest
      .addCase(updateGuest.pending, (state, action) => {
        state.loading = true;
        state.error = action.payload;
      })
      .addCase(updateGuest.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.currentGuest = action.payload;

        const updatedGuest = action.payload;
        const idx = state.guestData.findIndex((g) => g.id === updatedGuest.id);
        if (idx !== -1) {
          state.guestData[idx] = updatedGuest;
        }
      })
      .addCase(updateGuest.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error?.message;
      })

      //delete guest

      .addCase(deleteGuest.fulfilled, (state, action) => {
        state.loading = false;
        state.guestData = state.guestData.filter(
          (g) => g.id !== action.meta.arg
        );
      })

      //fetch all record guest
      .addCase(fetchCurrentGuestAll.pending, (state, action) => {
        state.loading = true;
        state.error = action.payload;
      })

      .addCase(fetchCurrentGuestAll.fulfilled, (state, action) => {
        state.loading = false;
        state.currentGuestData = action.payload?.response?.contents || [];
        state.totalItems = action.payload.response.totalItems;
        state.totalPages = action.payload.response.totalPages;
        state.currentPage = action.payload.response.currentPage;
        state.page = action.payload.response.page;
      })
      .addCase(fetchCurrentGuestAll.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //fetch  record guest
      .addCase(fetchRecordGuestAll.pending, (state, action) => {
        state.loading = true;
        state.error = action.payload;
      })

      .addCase(fetchRecordGuestAll.fulfilled, (state, action) => {
        state.loading = false;
        state.recordGuestData = action.payload?.response?.contents || [];
        state.totalItems = action.payload.response.totalItems;
        state.totalPages = action.payload.response.totalPages;
        state.currentPage = action.payload.response.currentPage;
        state.page = action.payload.response.page;
      })
      .addCase(fetchRecordGuestAll.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //status change

      .addCase(fetchChangeStatusGuest.pending, (state, action) => {
        state.loading = true;
        state.error = action.payload;
      })

      .addCase(fetchChangeStatusGuest.fulfilled, (state, action) => {
        state.loading = false;
        state.currentGuest = action.payload;

        if (Array.isArray(state.guestData)) {
          const idx = state.guestData.findIndex(
            (s) => s.id === action.payload.id
          );
          if (idx !== -1) state.guestData[idx] = action.payload;
        }
      })
      .addCase(fetchChangeStatusGuest.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default guestSlice.reducer;
