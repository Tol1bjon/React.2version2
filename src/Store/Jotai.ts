import { atom } from "jotai";

export const Data = atom([
    {
        name: "Rajabov Tolibjon",
        age: "17",
        id: 1
    },
    {
        name: "Kenjazoda Muhammad",
        age: "29",
        id: 2
    },
    {
        name: "Nazarov Umar",
        age: "17",
        id: 3
    }
])

export const deleteUser = atom(null, (get, set, id) => {
    set(Data, get(Data).filter((user) => user.id != id))
})

export const addUser = atom(null, (get, set, newUser: any) => {
    set(Data, [...get(Data), newUser])
})

export const editUser = atom(null, (get, set, user: any) => {
    set(Data, get(Data).map((item: any) => item.id == user.id ? user : item))
})