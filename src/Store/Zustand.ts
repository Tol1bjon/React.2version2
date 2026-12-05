import { create } from "zustand";

export const useData = create((set, get) => ({
    data: [
        {
            id: 1,
            name: "Muhammad",
            age: "12"
        },
        {
            id: 2,
            name: "Tolibjon",
            age: "18"
        },
        {
            id: 3,
            name: "Ahmad",
            age: "20"
        }
    ],

    deleteUser: (id) => set((state) => ({ data: state.data.filter((user) => user.id !== id) })),

    addUser: (user) => set((state) => ({ data: [...state.data, user] })),

    editUser: (user) => set((state) => ({ data: state.data.map((newUser) => newUser.id == user.id ? { ...newUser, ...user } : newUser )}))
}))