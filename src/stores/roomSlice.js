export const roomUrl = `${import.meta.env.VITE_API_URL}/rooms/api`;

//fetch all guest list

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { getAuthHeader } from "../utils/getAuthHeader";
import toast from "react-hot-toast";
export const fetchRooms=createAsyncThunk(
    "roomList/fetchRooms",async({status},{rejectWithValue})=>{
        try{
            const response=await axios.get(`${roomUrl}`,{
                params:{status},
                headers:getAuthHeader(),
            });
            
            return response.data;
        }catch(error){
            return rejectWithValue(error)
        }
    }
)

export const fetchRoomById=createAsyncThunk(
    "roomDetail/fetchRoomById",async({id},{rejectWithValue})=>{
        try{
            const response = await axios.get(`${roomUrl}/details/${id}`,{
                headers:getAuthHeader(),
            });
            return response.data;
        }catch(error){
            return rejectWithValue(error)
        }
    }
)
const roomSlice=createSlice({
    name:"room",
    initialState:{
        roomData:{},
        roomDetail:{},
        loading:false,
        error:null,
        initialized: false,
    },
    reducers:{},

    extraReducers:(builder)=>{
        builder
        .addCase(fetchRooms.pending,(state)=>{
            state.loading=true;
            state.error=null;
        })
        .addCase(fetchRooms.fulfilled,(state,action)=>{
            state.loading=false;
            state.roomData=action.payload || [];
        })
        .addCase(fetchRooms.rejected,(state,action)=>{
            state.loading=false;
            state.error=action.payload
        })

        //fetch room detail by id
        .addCase(fetchRoomById.pending,(state)=>{
            state.loading=true;
            state.error=null;
        })
        .addCase(fetchRoomById.fulfilled,(state,action)=>{
            state.loading=false;
            state.roomDetail=action.payload || {}
        })
        .addCase(fetchRoomById.rejected,(state,action)=>{
            state.loading=false;
            state.error=action.payload
        })
    }
})
export default roomSlice.reducer;