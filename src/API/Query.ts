import axios from "axios"
import { API, API2 } from "./API"

export const getCard = async(page: number) => {
    const {data} = await axios.get(API2, {
        params: {
            page,
            pageSize: 9
        }
    })
    return data
}

export const getUsers = async() => {
    try {
        const {data} = await axios.get(API)
        return data.data
    } catch (error) {
        console.log(error)
    }
}

export const deleteCard = async(id: number) => {
    try {
        await axios.delete(`${API2}/${id}`)
    } catch (error) {
        console.log(error)
    }
}

export const addCard = async(newCard: any) => {
    try {
        await axios.post(API2, newCard)
    } catch (error) {
        console.log(error)
    }
}

export const editCard = async(card: any) => {
    try {
        await axios.put(`${API2}/${card.id}`, card)
    } catch (error) {
        console.log(error)
    }
}

export const editStatusCard = async(id: number) => {
    try {
        await axios.patch(`${API2}/${id}/status`)
    } catch (error) {
        console.log(error)
    }
}

export const getCartById = async(id: number) => {
    try {
        const {data} = await axios.get(`${API2}/${id}`)
        return data
    } catch (error) {
        console.log(error)
    }
}

export const addImages = async({ id, formData }: { id: number; formData: FormData }) => {
    const { data } = await axios.post(`${API2}/${id}/images`, formData)
    return data
}

export const deleteImages = async(imageId: number) => {
    await axios.delete(`${API2}/images/${imageId}`)
}