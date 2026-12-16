import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import { API } from "./API"
import { deleteUser, getUsers } from "./Query"

export const useUsers = () => {
    return useQuery({
        queryKey: ['Data'],
        queryFn: getUsers
    })
}

export const useDeleteUser = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: deleteUser,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['Data'] })
        }
    })
}