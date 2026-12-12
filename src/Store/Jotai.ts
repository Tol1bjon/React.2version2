import { id } from 'zod/locales';
import { atom } from "jotai";
import { any } from "zod";

export const useDataA = atom([
    {
        id: 1,
        job: "Frontend"
    },
    {
        id: 2,
        job: "Backend"
    },
    {
        id: 3,
        job: "Fullstack"
    }
])

export const DeleteAtom = atom(null, (get, set, id: number) => {
    set(useDataA, get(useDataA).filter((user: any) => user.id != id))
})

export const AddAtom = atom(null, (get, set, user: any) => {
    set(useDataA, [...get(useDataA), ...user])
})

export const EditAtom = atom(null, (get, set, user: any) => {
    set(useDataA, get(useDataA).map((item: any) => user.id == item.id ? {...item, ...user} : item))
})