import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    Data: [
        {
            id: 1,
            status: false
        },
        {
            id: 2,
            status: false
        },
        {
            id: 3,
            status: false
        }
    ]
}

export const useDataR = createSlice({
    name: 'data',
    initialState,
    reducers: {
        DeleteR: (state, {payload}) => {
            state.Data = state.Data.filter((user: any) => user.id != payload)
        },

        AddR: (state, {payload}) => {
            state.Data = [...state.Data, payload]
        },

        EditR: (state, {payload}) => {
            state.Data = state.Data.map((user: any) => user.id == payload.id ? {...user, ...payload} : user)
        }
    }
})

export const { DeleteR, AddR, EditR } = useDataR.actions