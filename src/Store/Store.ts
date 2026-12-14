import { configureStore } from "@reduxjs/toolkit";
import reduxSyncReducer, { reduxAsyncReducer } from "./Redux";

export const store = configureStore({
    reducer: {
        reduxSync: reduxSyncReducer,
        reduxAsync: reduxAsyncReducer
    }
});
