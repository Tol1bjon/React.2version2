import axios from "axios";
import { atomWithRefresh } from "jotai/utils";
import { API } from "../API/API";
import { atom } from "jotai";

export const getData = atomWithRefresh(async() => {
    try {
        const {data} = await axios.get(API)
        return data.data
    } catch (error) {
        console.log(error)
    }
})

export const deleteData = atom(null, async(get, set, id: any) => {
    try {
        await axios.delete(API+"/"+id)
        set(getData)
    } catch (error) {
        console.log(error)
    }
})

export const AddData = atom(null, async(get, set, newUser: any) => {
    try {
        await axios.post(API, newUser)
        set(getData)
    } catch (error) {
        console.log(error)
    }
})

export const EditData = atom(null, async(get, set, {id, updateUser}: any) => {
    try {
        await axios.put(`${API}/${id}`, updateUser)
        set(getData)
    } catch (error) {
        console.log(error)
    }
})