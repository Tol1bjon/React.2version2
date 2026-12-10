import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { editCard, getUsers } from '../Store/Redux'

export default function Edit({ card, Onclose }) {
    const dispatch = useDispatch()
    const { Users } = useSelector((state: any) => state.data)

    const handleSubmit = (e: any) => {
        e.preventDefault()
        const updateCard = {
            name: e.target.name.value,
            description: e.target.description.value,
            userId: e.target.userId.value
        }
        dispatch(editCard({ id: card?.id, card: updateCard }))
        Onclose()
    }

    useEffect(() => {
        dispatch(getUsers())
    }, [dispatch])

  return (
    <dialog open={card}>
        <form onSubmit={handleSubmit} key={card?.id}>
            <input defaultValue={card?.name} type="text" name='name' placeholder='Name' />
            <input defaultValue={card?.description} type="text" name='description' placeholder='Description' />
            <select defaultValue={card?.userId} name="userId">
                {Users.map((user: any) => (
                    <option value={user.id}>{user.name}</option>
                ))}
            </select>
            <div>
                <button type='button' onClick={Onclose}>Cancel</button>
                <button type='submit'>Save</button>
            </div>
        </form>
    </dialog>
  )
}
