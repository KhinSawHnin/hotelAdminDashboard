export const roomUrl = `${import.meta.env.VITE_API_URL}/rooms/api`;

//fetch all guest list

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { getAuthHeader } from "../utils/getAuthHeader";
import toast from "react-hot-toast";
import api from "../services/api";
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

// export const fetchRoomName = createAsyncThunk(
//   "roomName/fetchRoomName",
//   async (stayType, { rejectWithValue }) => {
//     try {
//       const url =
//         stayType === "SECTION"
//           ? `${roomUrl}/select-list/double`
//           : `${roomUrl}/select-list`;

//       const response = await axios.get(url, {
        // headers: getAuthHeader(),
//       });

//       console.log("Fetched rooms:", url, response.data.response);
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(error.response?.data || error.message);
//     }
//   }
// );

export const fetchRoomNameList = createAsyncThunk(
  "roomList/fetchRoomNameList",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${roomUrl}/select-list`, {
        
        headers: getAuthHeader(),
      });

      return response.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const fetchRoomNameDouble = createAsyncThunk(
  "roomList/fetchRoomNameDouble",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${roomUrl}/select-list/double`, {
        
        headers: getAuthHeader(),
      });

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
      // console.log("axios response is",response.data)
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
    roomListNameList:[],
    roomListNameDouble:[],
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
      .addCase(fetchRoomNameList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRoomNameList.fulfilled, (state, action) => {
        state.loading = false;
        state.roomListNameList = action.payload.response || [];
      })
      .addCase(fetchRoomNameList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchRoomNameDouble.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRoomNameDouble.fulfilled, (state, action) => {
        state.loading = false;
        state.roomListNameDouble = action.payload.response || [];
      })
      .addCase(fetchRoomNameDouble.rejected, (state, action) => {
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
