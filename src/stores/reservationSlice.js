import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { getAuthHeader } from "../utils/getAuthHeader";
import toast from "react-hot-toast";


export const reservationUrl = `${
  import.meta.env.VITE_API_URL
}/reservations/api`;
import api from "../services/api";
//fetch all reservation list//current

export const fetchReservation = createAsyncThunk(
  "reservation/fetchReservation",
  async (params = {}, { rejectWithValue }) => {
    try {
      const { page = 0, size = 10 } = params;
      const response = await axios.get(`${reservationUrl}/list/current`, {
        params: size ? { page, size } : { page },
        headers: getAuthHeader(),
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

//fetch record reservation List//all axios

export const fetchReservationRecords = createAsyncThunk(
  "reservation/fetchReservationRecords",
  async ({ page = 0, size = 10 }, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${reservationUrl}/list`, {
        params: { page, size },
        headers: getAuthHeader(),
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

//create new reservation
export const createReservation = createAsyncThunk(
  "reservation/createReservation",
  async (reservationData, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${reservationUrl}`, reservationData, {
        headers: getAuthHeader(),
      });

      toast.success(response.data.message);
      return response.data;
    } catch (error) {
      // console.error("Full error:", error);
      const message = error.response?.data?.message || error.message;
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

//new update Price Per Night
export const updateLongStayPrice = createAsyncThunk(
  "reservation/updateLongStayPrice",
  async ({ id, price }, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `${reservationUrl}/update-long-stay-price/${id}`,
        {},
        {
          params: { price },
          headers: getAuthHeader(),
        }
      );
      toast.success(response.data.message);
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      return rejectWithValue(message);
    }
  }
);

//new update No Guest
export const updateNoGuest = createAsyncThunk(
  "reservation/updateNoGuest",
  async ({ id, guests }, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `${reservationUrl}/update-guest-number/${id}`,
        {},
        {
          params: { guests },
          headers: getAuthHeader(),
        }
      );

      toast.success(response.data.message);
      return response.data;
    } catch (error) {
      const message = error.response?.message || error.message;
      return rejectWithValue(message);
    }
  }
);

//new add people No Guest
export const updateContactPeople = createAsyncThunk(
  "reservation/updateContactPeople",
  async ({ id, contacts }, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `${reservationUrl}/update-contacts/${id}`,
        contacts,
        {
          headers: getAuthHeader(),
        }
      );

      toast.success(response.data.message);
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      return rejectWithValue(message);
    }
  }
);

//delete reservation

export const deleteReservation = createAsyncThunk(
  "reservation/deleteReservation",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.delete(`${reservationUrl}/delete/${id}`, {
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

export const fetchReservationById = createAsyncThunk(
  "reservation/fetchReservationById",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${reservationUrl}/detail/${id}`, {
        headers: getAuthHeader(),
      });
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

//update reservation

export const updateReservation = createAsyncThunk(
  "reservation/updateReservation",
  async ({ id, reservationData }, { rejectWithValue }) => {
    // console.log("reservationData is ", reservationData);
    try {
      const response = await axios.put(
        `${reservationUrl}/update/${id}`,
        reservationData,
        {
          headers: getAuthHeader(),
        }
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
//update checkIn
export const checkInReservation = createAsyncThunk(
  "reservation/checkInReservation",
  async ( id , { rejectWithValue }) => {
    // const checkout = getCheckoutDay();
    // console.log("time",checkout)

    try {
      const response = await axios.put(
        `${reservationUrl}/checkin/${id}`,
        {},
        {
          headers: getAuthHeader(),
        }
      );
      console.log("reservation",response)

      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      return rejectWithValue(message);
    }
  }
);
//update checkout

export const checkoutReservation = createAsyncThunk(
  "reservation/checkoutReservation",
  async ({ id }, { rejectWithValue }) => {
    // const checkout = getCheckoutDay();
    // console.log("time",checkout)

    try {
      const response = await axios.put(
        `${reservationUrl}/checkout/${id}`,
        {},
        {
          headers: getAuthHeader(),
        }
      );
      console.log("reservation",response)

      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      return rejectWithValue(message);
    }
  }
);

//update change room

export const changeRoom = createAsyncThunk(
  "changeRoom/changeRoom",
  async ({ id, newRoomId, extraPrice }, { rejectWithValue }) => {
    try {
      const payload = {
        id,
        newRoomId,
        extraPrice,
      };
      // console.log("payload is", payload);
      const response = await axios.put(
        `${reservationUrl}/${id}/change-room/${newRoomId}?extraPrice=${extraPrice}`,
        payload,
        {
          headers: getAuthHeader(),
        }
      );
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      return rejectWithValue(message);
    }
  }
);

//extend hours
export const extendHoursReservation = createAsyncThunk(
  "reservation/extendHoursReservation",
  async ({ id, hour, price }, { rejectWithValue }) => {
    try {
      const payload = {
        id,
        hour,
        price,
      };

      const response = await axios.post(
        `${reservationUrl}/extend-hours/${id}`,
        payload,
        {
          headers: getAuthHeader(),
        }
      );

      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      return rejectWithValue(message);
    }
  }
);

//extend days
export const extendDaysReservation = createAsyncThunk(
  "reservation/extendDaysReservation",
  async ({ id, day, price }, { rejectWithValue }) => {
    try {
      const payload = {
        day,
        price,
      };

      const response = await axios.post(
        `${reservationUrl}/extend-days/${id}`,
        payload,
        {
          headers: getAuthHeader(),
        }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// cancel reservation
export const cancelReservation = createAsyncThunk(
  "reservation/cancelReservation",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `${reservationUrl}/cancel/${id}`,
        {},
        {
          headers: getAuthHeader(),
        }
      );
      toast.success(response.data.message);
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      return rejectWithValue(message);
    }
  }
);

// Search reservation

export const searchReservation = createAsyncThunk(
  "reservation/searchReservation",
  async (params = {}, { rejectWithValue }) => {
    try {
      const { query } = params;
      const requestParams = {};
      if (query) requestParams.query = query;

      const response = await axios.get(`${reservationUrl}/search`, {
        params: requestParams,
        headers: getAuthHeader(),
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

// Search reservation Record

export const searchRecordReservation = createAsyncThunk(
  "reservation/searchRecordReservation",
  async (params = {}, { rejectWithValue }) => {
    try {
      const { page = 0, size, query, status = false } = params;
      const requestParams = { page };
      if (size) requestParams.size = size;
      if (query) requestParams.query = query;
      if (status !== undefined) requestParams.status = status;

      const response = await axios.get(
        query ? `${reservationUrl}/search` : `${reservationUrl}/list`,
        {
          params: requestParams,
          headers: getAuthHeader(),
        }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

//update change Deposit

export const updateDeposit = createAsyncThunk(
  "reservation/updateDeposit",
  async ({ id, deposit }, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `${reservationUrl}/update-deposit/${id}`,
        {},
        {
          params: { deposit },
          headers: getAuthHeader(),
        }
      );

      toast.success(response.data.message);
      return response.data;
    } catch (error) {
      const message = error.response?.message || error.message;
      return rejectWithValue(message);
    }
  }
);

//fetch stay-segments

export const fetchStaySegment = createAsyncThunk(
  "reservation/fetchStaySegment",
  async ({ id }, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${reservationUrl}/${id}/stay-segments`,
   
        {
          headers: getAuthHeader(),
        }
      );

      return response.data;
    } catch (error) {
      const message = error.response?.message || error.message;
      return rejectWithValue(message);
    }
  }
);

const reservationSlice = createSlice({
  name: "reservation",
  initialState: {
    reservationData: [],
     staySegments: [],
    reservationRecordData: [],
    contacts: [],
    recordTotalItems: 0,
    recordTotalPages: 0,
    totalItems: 0,
    totalPages: 0,
    currentPage: 1,
    currentReservation: null,
    checkoutData: null,
    checkInData: null,
    updateLongStayPriceData: null,
    updateNoGuestData: null,
    updateDepositData: null,
    extendHoursData: null,
    extendDaysData: null,
    cancelReservationData: null,
    changeRoomData: null,
    loading: false,
    error: null,
    initialized: false,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder
      //fetch reservation
      .addCase(fetchReservation.pending, (state, action) => {
        state.loading = true;
        state.error = action.payload;
      })
      .addCase(fetchReservation.fulfilled, (state, action) => {
        state.loading = false;
        state.reservationData = action.payload.response.contents || [];
        state.totalItems = action.payload.response.totalItems;
        state.totalPages = action.payload.response.totalPages;
        state.currentPage = action.payload.response.currentPage;
        state.page = action.payload.response.page;
      })

      .addCase(fetchReservation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //fetch reservation record
      .addCase(fetchReservationRecords.pending, (state, action) => {
        state.loading = true;
        state.error = action.payload;
      })

      .addCase(fetchReservationRecords.fulfilled, (state, action) => {
        state.loading = false;
        state.reservationRecordData = action.payload.response.contents || [];
        state.recordTotalItems = action.payload.response.totalItems;
        state.recordTotalPages = action.payload.response.totalPages;
        state.currentPage = action.payload.response.currentPage;
        state.page = action.payload.response.page;
      })
      .addCase(fetchReservationRecords.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //create reservation
      .addCase(createReservation.pending, (state) => {
        state.loading = true;
      })
      .addCase(createReservation.fulfilled, (state, action) => {
        state.loading = false;
        state.reservationData = action.payload;
      })
      .addCase(createReservation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //update Long Stay Prince
      .addCase(updateLongStayPrice.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateLongStayPrice.fulfilled, (state, action) => {
        state.loading = false;
        state.updateLongStayPriceData = action.payload;
      })
      .addCase(updateLongStayPrice.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //update No of Guest
      .addCase(updateNoGuest.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateNoGuest.fulfilled, (state, action) => {
        state.loading = false;
        state.updateNoGuestData = action.payload;
      })
      .addCase(updateNoGuest.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //update deposit
      .addCase(updateDeposit.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateDeposit.fulfilled, (state, action) => {
        state.loading = false;
        state.updateDepositData = action.payload;
      })
      .addCase(updateDeposit.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //update the reservation

      .addCase(updateReservation.pending, (state, action) => {
        state.loading = true;
        state.error = action.payload;
      })
      .addCase(updateReservation.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.currentReservation = action.payload;

        const updatedReservation = action.payload;
        const idx = state.reservationData.findIndex(
          (s) => s.id === updatedReservation.id
        );
        if (idx !== -1) {
          state.reservationData[idx] = updatedReservation;
        }
      })
      .addCase(updateReservation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error?.message;
      })

      .addCase(updateContactPeople.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateContactPeople.fulfilled, (state, action) => {
        state.loading = false;
        state.contacts = action.payload.contacts;
        state.currentReservation = action.payload;
      })
      .addCase(updateContactPeople.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error?.message;
      })

      //detail by id the reservation
      .addCase(fetchReservationById.pending, (state, action) => {
        state.loading = true;
        state.error = action.payload;
      })
      .addCase(fetchReservationById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentReservation = action.payload.response;
      })
      .addCase(fetchReservationById.rejected, (action, state) => {
        state.loading = false;
        state.error = action.payload;
      })
    //update checkIn
        .addCase(checkInReservation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(checkInReservation.fulfilled, (state, action) => {
        state.loading = false;
        state.checkInData = action.payload;
      })
      .addCase(checkInReservation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //update checkout

      .addCase(checkoutReservation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(checkoutReservation.fulfilled, (state, action) => {
        state.loading = false;
        state.checkoutData = action.payload;
      })
      .addCase(checkoutReservation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //change room
      .addCase(changeRoom.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(changeRoom.fulfilled, (state, action) => {
        state.loading = false;
        state.changeRoomData = action.payload;
      })
      .addCase(changeRoom.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //extend hours
      .addCase(extendHoursReservation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(extendHoursReservation.fulfilled, (state, action) => {
        state.loading = false;
        state.extendHoursData = action.payload;
      })
      .addCase(extendHoursReservation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //extend days
      .addCase(extendDaysReservation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(extendDaysReservation.fulfilled, (state, action) => {
        state.loading = false;
        state.extendDaysData = action.payload;
      })
      .addCase(extendDaysReservation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //cancel reservation
      .addCase(cancelReservation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(cancelReservation.fulfilled, (state, action) => {
        state.loading = false;
        state.cancelReservationData = action.payload;
      })
      .addCase(cancelReservation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //search Reservation
      .addCase(searchReservation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchReservation.fulfilled, (state, action) => {
        state.loading = false;
        state.reservationData = action.payload.response?.contents || [];
        state.totalItems = action.payload.response.totalItems;
        state.totalPages = action.payload.response.totalPages;
      })

      .addCase(searchReservation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //search Record Reservation
      .addCase(searchRecordReservation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchRecordReservation.fulfilled, (state, action) => {
        state.loading = false;
        state.reservationRecordData = action.payload.response.contents || [];
        state.recordTotalItems = action.payload.response.totalItems;
        state.recordTotalPages = action.payload.response.totalPages;
      })

      .addCase(searchRecordReservation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //stay segment
      .addCase(fetchStaySegment.pending, (state,action) => {
        state.loading = false;
        state.error = action.payload;
      })

     
      .addCase(fetchStaySegment.fulfilled, (state, action) => {
         state.loading = false;
        state.staySegments = action.payload.response || [];
      })

     
      .addCase(fetchStaySegment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //delete the reservation

      .addCase(deleteReservation.fulfilled, (state, action) => {
        state.loading = false;
        state.reservationData = state.reservationData.filter(
          (s) => s.id !== action.meta.arg
        );
      });
  },
});

export default reservationSlice.reducer;
