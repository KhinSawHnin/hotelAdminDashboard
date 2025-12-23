export const roomUrl = `${import.meta.env.VITE_API_URL}/rooms/api`;

//fetch all guest list

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { getAuthHeader } from "../utils/getAuthHeader";
import toast from "react-hot-toast";
export const fetchRooms = createAsyncThunk(
  "roomList/fetchRooms",
  async ({ page = 0, size = 10 }, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${roomUrl}/list`, {
         params: { page, size },
        headers: getAuthHeader(),
      });

      return response.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const fetchRoomById = createAsyncThunk(
  "roomDetail/fetchRoomById",
  async ({ id }, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${roomUrl}/details/${id}`, {
        headers: getAuthHeader(),
      });

 
      return response.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);


//fetch roomList name crete by po

export const fetchRoomName = createAsyncThunk(
  "roomName/fetchRoomName",
  async (type, { rejectWithValue }) => {
    try {
      let url = `${roomUrl}/select-list`;
       if (type === "SECTION") {
        url = `${roomUrl}/select-list/double`;
      }
      const response = await axios.get(url, {
        headers: getAuthHeader(),
      });

      // console.log("api response is",response.data)

      return response.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);


//change room status 
export const changeRoomStatus =createAsyncThunk(
  "roomStatus/changeRoomStatus",
  async({id,status},{rejectWithValue})=>{
    try{
      const response =await axios.patch(`${roomUrl}/change-status/${id}/${status}`,{},
        {
          headers:getAuthHeader()
        }
      )
      // console.log("api response is",response.data)
      toast.success(response.data.message)
      return response.data
    }catch(err){
      toast.error(err.response.data.message)
      return rejectWithValue(err)
    }
  }
)

//change room price
export const changeRoomPrice =createAsyncThunk(
  "roomPrice/changeRoomPrice",
  async({id,price},{rejectWithValue})=>{
    try{
      const response=await axios.patch(`${roomUrl}/change-price/${id}`,{},{
        params:{price},
        headers:getAuthHeader()
      })
      toast.success(response.data.message);
      return response.data;
    }catch (err){
      toast.error(err.response.data.message);
      return rejectWithValue(err)
    }
  }
)


const roomSlice = createSlice({
  name: "room",
  initialState: {
    roomData: {},
    roomDetail: {},
    roomListName:{},
    loading: false,
    error: null,
    roomStatus:null,
    roomPrice:null,
    initialized: false,
    totalItems:0,
    totalPages:0,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchRooms.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRooms.fulfilled, (state, action) => {
        state.loading = false;
        state.roomData = action.payload.response.contents || [];
        state.totalItems=action.payload.response.totalItems;
        state.totalPages=action.payload.response.totalPages;
      })
      .addCase(fetchRooms.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //fetch room detail by id
      .addCase(fetchRoomById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRoomById.fulfilled, (state, action) => {
        state.loading = false;
        state.roomDetail = action.payload || {};
      })
      .addCase(fetchRoomById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
     //fetch roomList name crete by po
      .addCase(fetchRoomName.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRoomName.fulfilled, (state, action) => {
        state.loading = false;
        state.roomListName = action.payload.response || [];
      })
      .addCase(fetchRoomName.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

     
      .addCase(changeRoomStatus.pending,(state)=>{
        state.loading=true;
        state.error=null;
      })
      .addCase(changeRoomStatus.fulfilled,(state,action)=>{
        state.loading=false;
        state.roomStatus=action.payload;
      })
      .addCase(changeRoomStatus.rejected,(state,action)=>{
        state.loading=false;
        state.error=action.payload
      })

      //change room price
      .addCase(changeRoomPrice.pending,(state)=>{
        state.loading=true;
        state.error=null;
      })
      .addCase(changeRoomPrice.fulfilled,(state,action)=>{
        state.loading=false;
        state.roomPrice=action.payload;
      })
      .addCase(changeRoomPrice.rejected,(state,action)=>{
        state.loading=false;
        state.error=action.payload;
      })
  },
});
export default roomSlice.reducer;
