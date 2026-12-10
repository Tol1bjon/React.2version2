import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { API, API2 } from "../API/API";



const initialState = {
    Cards: [],
    Users: [],
    loading: false,
    loading2: false,
    Stats: null
}


export const getCards = createAsyncThunk('data/getCards', async() => {
    try {
        const {data} = await axios.get(API)
        return data.data
    } catch (error) {
        console.log(error)
    }
})

export const getUsers = createAsyncThunk('data/getUsers', async() => {
    try {
        const {data} = await axios.get(API2)
        return data.data
    } catch (error) {
        console.log(error)
    }
})

export const deleteCard = createAsyncThunk('data/deleteCatd', async(id, {dispatch}) => {
    try {
        await axios.delete(API+'/'+id)
        dispatch(getCards())
    } catch (error) {
        console.log(error)
    }
})

export const addCard = createAsyncThunk('data/addCard', async(newCard, {dispatch}) => {
    try {
        await axios.post(API, newCard)
        dispatch(getCards())
    } catch (error) {
        console.log(error)
    }
})

export const editCard = createAsyncThunk('data/editCard', async({ id, card }: any, {dispatch}) => {
    try {
        await axios.put(`${API}/${id}`, card)
        dispatch(getCards())
    } catch (error) {
        console.log(error)
    }
})

export const editStatusUser = createAsyncThunk('data/editStatusUser', async(id: number, {dispatch}) => {
    try {
        await axios.patch(`${API}/${id}/status`)
        dispatch(getCards())
    } catch (error) {
        console.log(error)
    }
})

export const getCartById = createAsyncThunk('data/getCartById', async(id: number) => {
    try {
        const {data} = await axios.get(`${API}/${id}`)
        return data
    } catch (error) {
        console.log(error)
        throw error
    }
})

export const getStats = createAsyncThunk('data/getStats', async() => {
    try {
        const {data} = await axios.get(`${API}/stats`)
        return data
    } catch (error) {
        console.log(error)
    }
})

export const addImages = createAsyncThunk('data/addImages', async({ id, formData }: any, {dispatch}) => {
    try {
        await axios.post(`${API}/${id}/images`, formData)
        dispatch(getCards())
    } catch (error) {
        console.log(error)
    }
})

export const deleteImages = createAsyncThunk('data/deleteImages', async(imageId, {dispatch}) => {
    try {
        await axios.delete(`${API}/images/${imageId}`)
        dispatch(getCards())
        return imageId
    } catch (error) {
        console.log(error)
    }
})




export const Redux = createSlice({
    name: "data",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(getCards.pending, (state) => {
            state.loading = true
        }).addCase(getCards.fulfilled, (state, action) => {
            state.loading = false
            state.Cards = action.payload
        }).addCase(getCards.rejected, (state) => {
            state.loading = false
        })

        .addCase(getUsers.pending, (state) => {
            state.loading2 = true
        }).addCase(getUsers.fulfilled, (state, action) => {
            state.loading2 = false
            state.Users = action.payload
        }).addCase(getUsers.rejected, (state) => {
            state.loading2 = false
        })

        .addCase(getStats.fulfilled, (state, action) => {
            state.Stats = action.payload
        })
    }
})