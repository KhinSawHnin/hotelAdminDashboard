
export const apiUrl =`${import.meta.env.VITE_API_URL}`
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { getAuthHeader } from "../utils/getAuthHeader";
import toast from "react-hot-toast";
export const bucket = `${import.meta.env.VITE_AWS_BUCKET_NAME}`
export const region = `${import.meta.env.VITE_AWS_REGION}`
import api from "../services/api";

export const fileUpload = createAsyncThunk(
  "fileUpload/fileUpload",
  async ({ data}, { rejectWithValue }) => {
    try {
      const presignRes =await axios.post(`${apiUrl}/s3/put-presigned-url`,{
        key: data.key,
        contentType: data.contentType,
      },{
        headers: getAuthHeader(),
        "Content-Type": "application/json" ,
      })
     
      const presignedUrl = presignRes.data.response;
      //console.log("preding url", presignedUrl)
      //console.log("image type",data.contentType, data.key)
      const responsePreSign =await axios.put(presignedUrl, data.file, {
      headers: {
        "Content-Type": data.contentType,
      },
      });
      const fileUrl =`https://${bucket}.s3.${region}.amazonaws.com/${data.key}`;
      //console.log("presign response",responsePreSign.config.url)
      //const fileUrl = await api.put(`${apiUrl}/users/api/update-photo/${id}`, {
      //  params: presignedUrl,
      //  headers: getAuthHeader(),
      //})
      //console.log("file url",fileUrl)
      return {photo: fileUrl}
    } catch (error) {
      return rejectWithValue(error)
    }
  }
)

export const fetchImage = createAsyncThunk(
  "image/fetchImage",
  async ({ id, photo }, { rejectWithValue }) => {
    try {
      const response = await axios.put(`${apiUrl}/users/api/update-photo/${id}`,{}, {
        params: {photo},
        headers:getAuthHeader()
      })
      return response.data
    } catch (error) {
      return rejectWithValue(error)
    }
  }
)

// fetch nrc image
export const fetchNrc = createAsyncThunk(
  "nrc/fetchNrc",
  async ({ id, nrc }, { rejectWithValue }) => {
    try {
      const response = await axios.put(`${apiUrl}/users/api/update-nrc/${id}`, {}, {
        params:{nrc},
        headers:getAuthHeader()
      })
      return response.data;
    }catch(error){
      return rejectWithValue(error)
    }
  }
)
const fileUploadSlice = createSlice({
  name: "file",
  initialState: {
    file: {},
    img: null,
    nrc:null,
    loading: false,
    error: null,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder
    .addCase(fileUpload.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fileUpload.fulfilled, (state, action) => {
       
        state.loading = false;
        state.file = action.payload;
      })
      .addCase(fileUpload.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
    
    //fetch image
      .addCase(fetchImage.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchImage.fulfilled, (state, action) => {
        state.loading = false;
        state.img = action.payload;
      })
      .addCase(fetchImage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
    
    //fetch nrc
      .addCase(fetchNrc.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNrc.fulfilled, (state, action) => {
        state.loading = false;
        state.nrc = action.payload;
      })
      .addCase(fetchNrc.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
    })
  },
});

export default fileUploadSlice.reducer;