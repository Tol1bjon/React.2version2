import axios from "axios"
import { API } from "./API"

export const getUsers = async() => {
    try {
        const {data} = await axios.get(API)
        return data.data
    } catch (error) {
        console.log(error)
    }
}

export const deleteUser = async(id: number) => {
    try {
        await axios.delete(`${API}/${id}`)
        
    } catch (error) {
        console.log(error)
    }
}