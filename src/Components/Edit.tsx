import { useAtom } from 'jotai'
import React from 'react'
import { editUser } from '../Store/Jotai'

export default function Edit({ user, Onclose }) {
    const [, editU] = useAtom(editUser)

    const handleSubmit = (e: any) => {
        e.preventDefault()

        const updateUser = {
            name: e.target.name.value,
            age: e.target.age.value,
            id: user?.id
        }
        editU(updateUser)
        Onclose()
    }

  return (
    <dialog open={user}>
        <form onSubmit={handleSubmit} key={user?.id}>
            <input defaultValue={user?.name} type="text" placeholder='Name' name='name' />
            <input defaultValue={user?.age} type="number" placeholder='Age' name='age' />
            <div>
                <button type='button' onClick={Onclose}>Cancel</button>
                <button type='submit'>Save</button>
            </div>
        </form>
    </dialog>
  )
}
