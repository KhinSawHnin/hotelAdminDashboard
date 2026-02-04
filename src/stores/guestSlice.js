import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { getAuthHeader } from "../utils/getAuthHeader";
import toast from "react-hot-toast";
export const guestUrl = `${import.meta.env.VITE_API_URL}/guests/api`;
import api from "../services/api";
export const guestRecordUrl = `${
  import.meta.env.VITE_API_URL
}/guest-records/api`;

//fetch all guest list

export const fetchGuest = createAsyncThunk(
  "guest/fetchGuest",
  async (params = {}, { rejectWithValue }) => {
    try {
      const { page = 0, size = 10 } = params;
      const response = await axios.get(`${guestUrl}/list`, {
        params: size ? { page, size } : { page },
        headers: getAuthHeader(),
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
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
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      toast.error(message);
      return rejectWithValue(message);
    }
  },
);

//search guest

export const searchGuest = createAsyncThunk(
  "guest/searchGuest",
  async (params = {}, { rejectWithValue }) => {
    try {
      const { page = 0, size, query } = params;
      const requestParams = { page };
      if (size) requestParams.size = size;
      if (query) requestParams.query = query;

      const response = await axios.get(
        query ? `${guestUrl}/search` : `${guestUrl}/list`,
        {
          params: requestParams,
          headers: getAuthHeader(),
        },
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  },
);
// Search Guest Records

export const searchRecordGuest = createAsyncThunk(
  "guest/searchRecordGuest",
  async (params = {}, { rejectWithValue }) => {
    try {
      const { page = 0, size, query, current = false } = params;
      const requestParams = { page };
      if (size) requestParams.size = size;
      if (query) requestParams.query = query;
      if (current !== undefined) requestParams.current = current;

      const response = await axios.get(
        query ? `${guestRecordUrl}/search` : `${guestRecordUrl}/list/all`,
        {
          params: requestParams,
          headers: getAuthHeader(),
        },
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  },
);

//current
export const searchCurrentGuest = createAsyncThunk(
  "guest/searchCurrentGuest",
  async (params = {}, { rejectWithValue }) => {
    try {
      const { page = 0, size, query, current = true } = params;
      const requestParams = { page };
      if (size) requestParams.size = size;
      if (query) requestParams.query = query;
      if (current !== undefined) requestParams.current = current;

      const response = await axios.get(
        query ? `${guestRecordUrl}/search` : `${guestRecordUrl}/list/current`,
        {
          params: requestParams,
          headers: getAuthHeader(),
        },
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  },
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

      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      toast.error(message);
      return rejectWithValue(message);
    }
  },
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
  },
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
  },
);

// Current Guests

export const fetchCurrentGuests = createAsyncThunk(
  "guest/fetchCurrentGuests",
  async ({ page = 0, size = 10 }, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${guestRecordUrl}/list/current`, {
        params: { page, size },
        headers: getAuthHeader(),
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

// All Guest Records
export const fetchAllGuestRecords = createAsyncThunk(
  "guest/fetchAllGuestRecords",
  async ({ page = 0, size = 10 }, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${guestRecordUrl}/list/all`, {
        params: { page, size },
        headers: getAuthHeader(),
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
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
        },
      );
      // console.log("status result is response", response.data);
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      toast.error(message);
      return rejectWithValue(message);
    }
  },
);

// fetch image guest
export const fetchGuestImage = createAsyncThunk(
  "guestImage/fetchGuestImage",
  async ({ id, photo }, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `${guestUrl}/update-photo/${id}`,
        {},
        {
          params: { photo },
          headers: getAuthHeader(),
        },
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

//fetch //guest status
export const fetchGuestNrc = createAsyncThunk(
  "guestNrc/fetchGuestNrc",
  async ({ id, nrc }, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `${guestUrl}/update-nrc/${id}`,
        {},
        {
          params: { nrc },
          headers: getAuthHeader(),
        },
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

//guest status
// export const guestStatus = createAsyncThunk(
//   "guest/guestStatus",
//   async (guestNrc, { rejectWithValue }) => {
//     try {
//       const response = await axios.get(
//         `${guestUrl}/check-guest-status?nrc=${guestNrc}`,
//         { headers: getAuthHeader() },
//       );

//       return response.data;
//     } catch (error) {
//       const message = error.response?.data?.message || error.message;
//       return rejectWithValue(message);
//     }
//   },
// );
export const guestStatus = createAsyncThunk(
  "guest/guestStatus",
  async (guestNrc, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${guestUrl}/check-guest-status?nrc=${encodeURIComponent(guestNrc)}`,
        { headers: getAuthHeader() }
      );

      // returned backend data already has code
      return response.data;
    } catch (error) {
      const status = error.response?.status;
      const data = error.response?.data;

    
      if (status === 404 && data) {
        return data; 
      }

      // other errors we want to reject
      return rejectWithValue(data?.message || error.message);
    }
  }
);


const guestSlice = createSlice({
  name: "guest",
  initialState: {
    guestData: [],
    img: null,
    nrc: null,
    currentGuest: null,
    totalItems: 0,
    totalPages: 0,
    currentPage: 1,
    statusGuestData: null,
    totalItemsCurrent: 0,
    totalPagesCurrent: 0,
    totalItemsRecords: 0,
    totalPagesRecords: 0,
    // current guests
    currentGuestData: [],
    // all / record guests 4 data
    recordGuestData: [],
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
        state.currentGuestPage = action.payload.response.currentGuestPage;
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
        state.totalItems = action.payload.response.totalItems;
        state.totalPages = action.payload.response.totalPages;
      })

      .addCase(searchGuest.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //search guest record
      .addCase(searchRecordGuest.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchRecordGuest.fulfilled, (state, action) => {
        state.loading = false;
        state.recordGuestData = action.payload.response?.contents || [];
        state.totalItemsRecords = action.payload?.response?.totalItems || 0;
        state.totalPagesRecords = action.payload?.response?.totalPages || 1;
      })

      .addCase(searchRecordGuest.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //search guest current
      .addCase(searchCurrentGuest.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchCurrentGuest.fulfilled, (state, action) => {
        state.loading = false;
        state.currentGuestData = action.payload.response?.contents || [];
        state.totalItemsCurrent = action.payload?.response?.totalItems;
        state.totalPagesCurrent = action.payload?.response?.totalPages ?? 1;
      })

      .addCase(searchCurrentGuest.rejected, (state, action) => {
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
          (g) => g.id !== action.meta.arg,
        );
      })

      //Current Guests
      .addCase(fetchCurrentGuests.pending, (state, action) => {
        state.loading = true;
        state.error = action.payload;
      })

      .addCase(fetchCurrentGuests.fulfilled, (state, action) => {
        state.loading = false;
        state.currentGuestData = action.payload?.response?.contents || [];
        state.totalItemsCurrent = action.payload?.response?.totalItems;
        state.totalPagesCurrent = action.payload?.response?.totalPages ?? 1;
        state.currentPage = action.payload.response.currentPage;
        state.page = action.payload.response.page;
      })
      .addCase(fetchCurrentGuests.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //All Guest Records
      .addCase(fetchAllGuestRecords.pending, (state, action) => {
        state.loading = true;
        state.error = action.payload;
      })

      .addCase(fetchAllGuestRecords.fulfilled, (state, action) => {
        state.loading = false;
        state.recordGuestData = action.payload?.response?.contents || [];
        state.totalItemsRecords = action.payload?.response?.totalItems;
        state.totalPagesRecords = action.payload?.response?.totalPages ?? 1;
        state.page = action.payload.response.page;
      })
      .addCase(fetchAllGuestRecords.rejected, (state, action) => {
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
            (s) => s.id === action.payload.id,
          );
          if (idx !== -1) state.guestData[idx] = action.payload;
        }
      })
      //fetch guest img
      .addCase(fetchChangeStatusGuest.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchGuestImage.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchGuestImage.fulfilled, (state, action) => {
        state.loading = false;
        state.img = action.payload;
      })
      // fetch guest nrc
      .addCase(fetchGuestNrc.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchGuestNrc.fulfilled, (state, action) => {
        state.loading = false;
        state.nrc = action.payload;
      })
      .addCase(fetchGuestNrc.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //guest status change
      .addCase(guestStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(guestStatus.fulfilled, (state, action) => {
        state.loading = false;
        state.statusGuestData = action.payload;
      })
      // .addCase(guestStatus.rejected, (state, action) => {
      //   state.loading = false;
      //   state.statusGuestData = { code: 404,
      //     message: action.payload,
      //     response: null,
      //   };
      // });
      .addCase(guestStatus.rejected, (state, action) => {
  state.loading = false;
  state.error = action.payload;
});
  },
});

export default guestSlice.reducer;
