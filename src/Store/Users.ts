import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API, API2 } from "../API/API";

export const UsersAPI = createApi({
    reducerPath: 'API',
    baseQuery: fetchBaseQuery({ baseUrl: API }),
    tagTypes: ['USERS'],
    endpoints: (build) => ({
        getCards: build.query({
            query: () => '',
            providesTags: ['USERS']
        }),

        getUsers: build.query({
            query: () => API2,
        }),

        deleteCard: build.mutation({
            query: (id: number) => ({
                url: `/${id}`,
                method: "DELETE"
            }),
            invalidatesTags: ['USERS']
        }),

        addCard: build.mutation({
            query: (newUser: any) => ({
                url: '',
                method: "POST",
                body: newUser
            }),
            invalidatesTags: ['USERS']
        }),

        editCard: build.mutation({
            query: ({id, body}) => ({
                url: `/${id}`,
                method: "PUT",
                body,
            }),
            invalidatesTags: ['USERS']
        }),

        getTodoFul: build.infiniteQuery({
            infiniteQueryOptions: {
                initialPageParam: 1,
                getNextPageParam: (lastPage, allPages, lastPageParam) => {
                    if (lastPageParam >= lastPage?.totalPages) return undefined
                    return lastPageParam + 1
                },
            },
            query: ({ pageParam }) => `?page=${pageParam}`,
            providesTags: ['USERS'],
        }),
    })
})

export const { useGetCardsQuery, useDeleteCardMutation, useGetTodoFulInfiniteQuery, useGetUsersQuery, useAddCardMutation, useEditCardMutation } = UsersAPI