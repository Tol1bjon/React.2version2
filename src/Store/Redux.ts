import { createSlice } from "@reduxjs/toolkit";

interface Users {
    id: number,
    name: string,
    age: string,
}

export interface InitialState {
    Data: Users[]
}

const initialState: InitialState = {
    Data: [
        {
            id: 1,
            name: "Kenjazoda Muhammad",
            age: "18"
        },
        {
            id: 2,
            name: "Rajabov Tolibjon",
            age: "12"
        },
        {
            id: 3,
            name: "Nazarov Umar",
            age: "55"
        }
    ]
}

export const Redux = createSlice({
    name: 'data',
    initialState,
    reducers: {
        deleteUser: (state, { payload }) => {
            state.Data = state.Data.filter((user) => user.id != payload)
        },

        addUser: (state, { payload }) => {
            state.Data = [...state.Data, payload]
        },

        editUser: (state, { payload }) => {
            state.Data = state.Data.map((user) => user.id == payload.id ? payload : user)
        }
    }
})

export const { deleteUser, addUser, editUser } = Redux.actions