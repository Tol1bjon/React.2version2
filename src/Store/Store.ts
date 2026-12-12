import { configureStore } from "@reduxjs/toolkit";
import { useDataR } from "./Redux";

export const Store = configureStore({
    reducer: {
        data: useDataR.reducer
    }
})