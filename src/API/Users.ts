import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { addCard, addImages, deleteCard, deleteImages, editCard, editStatusCard, getCard, getCartById, getUsers } from "./Query"

export const useCards = () => {
    return useInfiniteQuery({
        queryKey: ['Data'],
        queryFn: ({ pageParam }) => getCard(pageParam),
        initialPageParam: 1,
        getNextPageParam: (lastPage) => lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined
    })
}

export const useUsers = () => {
    return useQuery({
        queryKey: ['Data2'],
        queryFn: getUsers
    })
}

export const useCardById = (id: number) => {
    return useQuery({
        queryKey: ['Card', id],
        queryFn: () => getCartById(id)
    })
}

export const useDeleteCard = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: deleteCard,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['Data'] })
        }
    })
}

export const useAddCard = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: addCard,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['Data'] })
        }
    })
}

export const useEditCard = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: editCard,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['Data'] })
        }
    })
}

export const useEditStatusCard = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: editStatusCard,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['Data'] })
        }
    })
}

export const useAddImages = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: addImages,
        onSuccess: (_data, { id }) => {
            queryClient.invalidateQueries({ queryKey: ['Data'] })
            queryClient.invalidateQueries({ queryKey: ['Card', id] })
        }
    })
}

export const useDeleteImages = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: deleteImages,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['Data'] })
        }
    })
}