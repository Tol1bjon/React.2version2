import axios from "axios";
import { create } from "zustand";
import { API } from "../API/API";

export const useZustand = create((set, get)=>({
    dataList: [],

    getUsers: async({search = "", select = ""} = {}) => {
        try {
            const {data} = await axios.get(API, {
                params: {
                    search: search || undefined,
                    status: select || undefined
                }
            })
            set({ dataList: data })
        } catch (error) {
            console.log(error)
        }
    },

    deleteUser: async(id) => {
        try {
            await axios.delete(`${API}/${id}`)
            get().getUsers()
        } catch (error) {
            console.log(error)
        }
    },

    addUser: async(newUser) => {
        try {
            await axios.post(API, newUser)
            get().getUsers()
        } catch (error) {
            console.log(error)
        }
    },

    editUser: async(id, updateUser) => {
        try {
            await axios.put(`${API}/${id}`, updateUser)
            get().getUsers()
        } catch (error) {
            console.log(error)
        }
    }
}))