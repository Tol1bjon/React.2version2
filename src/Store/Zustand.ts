import axios from "axios";
import { create } from "zustand";
import { API } from "../API/API";

export const ZustandStoreSync = create((set) => ({
    DataZ: [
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
    ],

    deleteZ: (id: number) => set((state: any) => ({
        DataZ: state.DataZ.filter((user: any) => user.id != id)
    })),

    addZ: (user: any) => set((state: any) => ({
        DataZ: [...state.DataZ, user]
    })),

    editZ: (user: any) => set((state: any) => ({
        DataZ: state.DataZ.map((item: any) => item.id == user.id ? { ...item, ...user } : item)
    }))
}));

export const ZustandStoreAsync = create((set, get: any) => ({
    DataZA: [],
    loading: false,
    error: null,

    getZA: async () => {
        set({ loading: true, error: null });
        try {
            const { data } = await axios.get(API);
            set({ DataZA: data.data ?? [], loading: false });
        } catch (err: any) {
            set({ error: err?.message ?? "Failed to load users", loading: false });
        }
    },

    addZA: async (user: { name: string; age: number; status: boolean }) => {
        await axios.post(API, user);
        await get().getZA();
    },

    editZA: async (id: number, user: { name: string; age: number; status: boolean }) => {
        await axios.put(`${API}/${id}`, user);
        await get().getZA();
    },

    deleteZA: async (id: number) => {
        await axios.delete(`${API}/${id}`);
        await get().getZA();
    }
}));
