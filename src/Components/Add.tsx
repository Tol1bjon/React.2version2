import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addCard, getUsers } from '../Store/Redux'

export default function Add({ open, Onclose }) {
    const dispatch = useDispatch()
    const { Users } = useSelector((state: any) => state.data)

    const handleSubmit = (e: any) => {
        e.preventDefault()
        const body = new FormData(e.currentTarget)
        dispatch(addCard(body))
        Onclose()
    }

    useEffect(() => {
        dispatch(getUsers())
    }, [])

  return (
    <dialog open={open}>
        <form onSubmit={handleSubmit}>
            <input type="file" name='images' />
            <input type="text" name='name' placeholder='Name' />
            <input type="text" name='description' placeholder='Description' />
            <select name="userId">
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
