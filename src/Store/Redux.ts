import axios  from 'axios';
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API } from '../API/API';


interface Cards {
    id: number,
    name: string,
    description: string | null,
    isCompleted: boolean,
    priority: 'low' | 'medium' | 'high',
    images: { id: number, url: string }[]
}

interface InitialState {
    Data: Cards[]
}

const initialState: InitialState = {
    Data: []
}




export const getCards = createAsyncThunk('data/getCards', async() => {
    try {
        const {data} = await axios.get(API)
        return data.data
    } catch (error) {
        console.log(error)
    }
})

export const deleteCard = createAsyncThunk('data/deleteCard', async(id, {dispatch}) => {
    try {
        await axios.delete(API+"/"+id)
        dispatch(getCards())
    } catch (error) {
        console.log(error)
    }
})

export const addCard = createAsyncThunk('data/addCard', async(newUser, {dispatch}) => {
    try {
        await axios.post(API, newUser)
        dispatch(getCards())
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
        }).addCase(getCards.fulfilled, (state, action) => {
            state.Data = action.payload
        }).addCase(getCards.rejected, (state) => {})
    }
})