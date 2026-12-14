import axios from "axios";
import { atom } from "jotai";
import { API } from "../API/API";

export const useDataJotai = atom([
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
]);

export const deleteJ = atom(null, (get, set, id: number) => {
    set(useDataJotai, get(useDataJotai).filter((user: any) => user.id != id));
});

export const addJ = atom(null, (get, set, user: any) => {
    set(useDataJotai, [...get(useDataJotai), user]);
});

export const editJ = atom(null, (get, set, user: any) => {
    set(
        useDataJotai,
        get(useDataJotai).map((item: any) => item.id == user.id ? { ...item, ...user } : item)
    );
});

export const dataJotaiAsync = atom<any[]>([]);
export const loadingJotaiAsync = atom(false);
export const errorJotaiAsync = atom<string | null>(null);

export const getJA = atom(null, async (_get, set) => {
    set(loadingJotaiAsync, true);
    set(errorJotaiAsync, null);
    try {
        const { data } = await axios.get(API);
        set(dataJotaiAsync, data.data ?? []);
    } catch (err: any) {
        set(errorJotaiAsync, err?.message ?? "Failed to load users");
    } finally {
        set(loadingJotaiAsync, false);
    }
});

export const addJA = atom(null, async (_get, set, user: { name: string; age: number; status: boolean }) => {
    await axios.post(API, user);
    await set(getJA);
});

export const editJA = atom(
    null,
    async (_get, set, payload: { id: number; user: { name: string; age: number; status: boolean } }) => {
        await axios.put(`${API}/${payload.id}`, payload.user);
        await set(getJA);
    }
);

export const deleteJA = atom(null, async (_get, set, id: number) => {
    await axios.delete(`${API}/${id}`);
    await set(getJA);
});
