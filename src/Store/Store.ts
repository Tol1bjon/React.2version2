import { configureStore } from "@reduxjs/toolkit";
import { UsersAPI } from "./Users";

export const Store = configureStore({
    reducer: {
        [UsersAPI.reducerPath]: UsersAPI.reducer
    },
    middleware: (getDefaultMiddleware: any) => getDefaultMiddleware().concat(UsersAPI.middleware)
})