import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API } from "../API/API";
import axios from "axios";


interface Users {
    id: number,
    name: string,
    age: any,
    status: boolean
}


interface InitialState {
    Data: Users[],
    loading: boolean
}


const initialState: InitialState = {
    Data: [],
    loading: false
}


export const getData = createAsyncThunk('data/getData', async() => {
    try {
        const {data} = await axios.get(API)
        return data.data
    } catch (error) {
        console.log(error)
    }
})


export const deleteUser = createAsyncThunk('data/deleteUser', async(id, {dispatch}) => {
    try {
        await axios.delete(API+'/'+id)
        dispatch(getData())
    } catch (error) {
        console.log(error)
    }
})


export const addUser = createAsyncThunk('data/addUser', async(newUser, {dispatch}) => {
    try {
        await axios.post(API, newUser)
        dispatch(getData())
    } catch (error) {
        console.log(error)
    }
})


export const editUser = createAsyncThunk('data/editUser', async({ id, user }, { dispatch }) => {
    try {
        await axios.put(`${API}/${id}`, user)
        dispatch(getData())
    } catch (error) {
        console.log(error)
    }
})


export const Redux = createSlice({
    name: "data",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(getData.pending, (state) => {
            state.loading = true
        }).addCase(getData.fulfilled, (state, action) => {
            state.loading = false,
            state.Data = action.payload
        }).addCase(getData.rejected, (state) => {
            state.loading = false
        })
    }
})