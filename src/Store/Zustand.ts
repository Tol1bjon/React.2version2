import { create } from "zustand";

export const useDataZ = create((set, get) => ({
    DataZ: [
        {
            id: 1,
            name: "Rajabov Tolibjon"
        },
        {
            id: 2,
            name: "Nazarov Umar"
        },
        {
            id: 3,
            name: "Kenjazoda Muhammad"
        }
    ],

    DeleteZ: (id: number) => set((state: any) => ({ DataZ: state.DataZ.filter((user: any) => user.id != id) })),

    AddZ: (user: any) => set((state: any) => ({ DataZ: [...state.DataZ, ...user] })),

    EditZ: (user: any) => set((state: any) => ({ DataZ: state.DataZ.map((item: any) => item.id == user.id ? {...item, ...user} : item) }))
}))