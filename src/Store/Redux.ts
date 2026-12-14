import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { API } from "../API/API";

export const reduxSyncSlice = createSlice({
    name: "reduxSync",
    initialState: {
        DataR: [
            {
                id: 1,
                name: "Rajabov Tolibjon",
                job: "Frontend",
                age: 17,
                city: "Dushanbe",
                email: "tolibrajabov370@gmail.com",
                status: false
            },
            {
                id: 2,
                name: "Kenjazoda Muhammad",
                job: "Backend",
                age: 20,
                city: "Khujand",
                email: "kmuhammad105@gmail.com",
                status: false
            },
            {
                id: 3,
                name: "Nazarov Umar",
                job: "FullStack",
                age: 30,
                city: "Tashkent",
                email: "numar15@gmail.com",
                status: false
            }
        ]
    },
    reducers: {
        deleteR: (state, action) => {
            state.DataR = state.DataR.filter((user) => user.id != action.payload);
        },
        addR: (state, action) => {
            state.DataR.push(action.payload);
        },
        editR: (state, action) => {
            state.DataR = state.DataR.map((item) =>
                item.id == action.payload.id ? { ...item, ...action.payload } : item
            );
        }
    }
});

export const getRA = createAsyncThunk("reduxAsync/getRA", async () => {
    const { data } = await axios.get(API);
    return data.data ?? [];
});

export const addRA = createAsyncThunk(
    "reduxAsync/addRA",
    async (user: { name: string; age: number; status: boolean }, { dispatch }) => {
        await axios.post(API, user);
        await dispatch(getRA());
    }
);

export const editRA = createAsyncThunk(
    "reduxAsync/editRA",
    async (payload: { id: number; user: { name: string; age: number; status: boolean } }, { dispatch }) => {
        await axios.put(`${API}/${payload.id}`, payload.user);
        await dispatch(getRA());
    }
);

export const deleteRA = createAsyncThunk(
    "reduxAsync/deleteRA",
    async (id: number, { dispatch }) => {
        await axios.delete(`${API}/${id}`);
        await dispatch(getRA());
    }
);

export const reduxAsyncSlice = createSlice({
    name: "reduxAsync",
    initialState: {
        DataRA: [] as any[],
        loading: false,
        error: null as string | null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getRA.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getRA.fulfilled, (state, action) => {
                state.DataRA = action.payload;
                state.loading = false;
            })
            .addCase(getRA.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message ?? "Failed to load users";
            });
    }
});

export const { deleteR, addR, editR } = reduxSyncSlice.actions;
export const reduxAsyncReducer = reduxAsyncSlice.reducer;
export default reduxSyncSlice.reducer;
