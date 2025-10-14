
export const guestUrl = `${import.meta.env.VITE_API_URL}/guests/api`;

//fetch all guest list

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { getAuthHeader } from "../utils/getAuthHeader";
import toast from "react-hot-toast";

export const fetchGuest=createAsyncThunk(
    "guest/fetchGuest",
    async({page=0,size=10},{rejectWithValue})=>{
        try{
            const response=await axios.get(`${guestUrl}`,{
                params:{page,size},
                headers:getAuthHeader(),
            });
            return response.data;

        }catch(error){
           return rejectWithValue(error.message); 
        }
    }
)

//create new guess

export const createGuest=createAsyncThunk(
    "guest/createGuest",
    async(guestData,{rejectWithValue})=>{
        try{
            const response=await axios.post(`${guestUrl}/register`,guestData,{
                headers:getAuthHeader(),
            })
            toast.success(response.data.message);
            return response.date;
        }catch(error){
            const message=error.response?.data?.message || error.message;
            toast.error(message);
            return rejectWithValue(message)
        }
    }
)

const guestSlice=createSlice({
    name:"guest",
    initialState:{
        guestData:[],
        loading:false,
        error:null,
        initialized: false,
    },
    reducers:{},

    extraReducers:(builder)=>{
        builder

        //fetch guest
        .addCase(fetchGuest.pending,(state,action)=>{
            state.loading=false;
            state.error=action.payload;
        })

        .addCase(fetchGuest.fulfilled,(state,action)=>{
             state.loading=false;
             state.guestData=action.payload.response.contents || [];
             state.totalItems = action.payload.response.totalItems;
             state.totalPages = action.payload.response.totalPages;
             state.page = action.payload.response.page;
        })
        .addCase(fetchGuest.rejected,(state,action)=>{
            state.loading=false;
            state.error=action.payload;
        })

        //create guest

        .addCase(createGuest.pending,(state)=>{
            state.status="loading";
        })

        .addCase(createGuest.fulfilled,(state,action)=>{
            state.status="succeeded"
            state.guestData=action.payload;
        })
        .addCase(createGuest.rejected,(state,action)=>{
            state.status="failed";
            state.error=action.payload;
        })
    }
})

export default guestSlice.reducer;