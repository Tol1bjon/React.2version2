import { fetchBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";
import { API } from "./API";

export const UsersAPI = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({ baseUrl: API }),
    tagTypes: ['Users'],
    endpoints: (builder) => ({
        getUsers: builder.query({
            query: () => '',
            providesTags: ['Users']
        }),

        addUser: builder.mutation({
            query: (body: { name: string; age: number; status: boolean }) => ({
                url: '',
                method: "POST",
                body,
            }),
            invalidatesTags: ['Users']
        }),

        editUser: builder.mutation({
            query: ({ id, ...body }: { id: number; name: string; age: number; status: boolean }) => ({
                url: `/${id}`,
                method: "PUT",
                body,
            }),
            invalidatesTags: ['Users']
        }),

        deleteUser: builder.mutation({
            query: (id: number) => ({
                url: `/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ['Users']
        })
    })
})

export const { useGetUsersQuery, useAddUserMutation, useEditUserMutation, useDeleteUserMutation } = UsersAPI







// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
// import { API } from "./API";


// export const usersAPI = createApi({
//     reducerPath: "api",
//     baseQuery: fetchBaseQuery({ baseUrl: API }),
//     endpoints: (build) => ({
//         getUsers: build.query({
//             query: () => ''
//         }),

//         deleteUser: build.query({
//             query: (id: number) => ''
//         })
//     })
// })

// export const { useGetUsersQuery } = usersAPI