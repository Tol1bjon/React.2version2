import React from 'react'
import { useDispatch } from 'react-redux'
import { editUser } from '../Store/Redux'

export default function Edit({ user, Onclose }) {
    const dispatch = useDispatch()

    const handleSubmit = (e) => {
        e.preventDefault()
        const updateUser = {
            name: e.target.name.value,
            age: Number(e.target.age.value),
            status: e.target.status.value === "true"
        }
        dispatch(editUser({ id: user?.id, user: updateUser }))
        Onclose()
    }

  return (
    <dialog open={user} onClose={Onclose}>
        <form onSubmit={handleSubmit} key={user?.id}>
            <input defaultValue={user?.name} type="text" name='name' placeholder='Name' />
            <input defaultValue={user?.age} type="number" name='age' placeholder='Age' />
            <select defaultValue={user?.status} name="status">
                <option value="true">ACTIVE</option>
                <option value="false">INACTIVE</option>
            </select>
            <div>
                <button type='button' onClick={Onclose}>Cancel</button>
                <button type='submit'>Save</button>
            </div>
        </form>
    </dialog>
  )
}
