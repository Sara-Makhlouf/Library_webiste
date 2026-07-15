import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosClient from "../../api/axios";

export const login = createAsyncThunk(
    "login",
   async(data,thunkApi)=>{
try {
    const response = await axiosClient.post("/login",data);
return response.data;
}
catch(e){
    return thunkApi.rejectWithValue(e.response.data.message)
};
   }
);
export const registar = createAsyncThunk ("registar",async(data,thunkApi)=>{
    try {
const response = await axiosClient.post("/register",data);
return response.data;
}

    catch(e){
        return thunkApi.rejectWithValue(e.response.data.message);
    }

});