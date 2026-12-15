import { configureStore } from "@reduxjs/toolkit";
import { UsersAPI } from "../API/Users";

export const Store = configureStore({
    reducer: {
        [UsersAPI.reducerPath]: UsersAPI.reducer
    },

    middleware: (getware) => getware().concat(UsersAPI.middleware)
})



// import { configureStore } from "@reduxjs/toolkit";
// import { usersAPI } from "../API/Users";

// export const Store = configureStore({
//     reducer: {
//         [usersAPI.reducerPath]: usersAPI.reducer
//     },

//     middleware: (getDefaultMiddleware) =>
//         getDefaultMiddleware().concat(usersAPI.middleware)
// })