import { useSetAtom } from 'jotai'
import React from 'react'
import { EditData } from '../Store/Jotai'

export default function Edit({ user, Onclose }) {
  const editU = useSetAtom(EditData)

  const handleSubmit = (e: any) => {
    e.preventDefault()
    const updateUser = {
      name: e.target.name.value,
      age: e.target.age.value
    }
    editU({id: user?.id, updateUser: updateUser})
    Onclose()
  }

  return (
    <dialog open={user}>
        <form onSubmit={handleSubmit}>
            <input defaultValue={user?.name} type="text" placeholder='Name' name='name' />
            <input defaultValue={user?.age} type="number" placeholder='Age' name='age' />
            <div>
                <button onClick={Onclose} type='button'>Cancel</button>
                <button type='submit'>Save</button>
            </div>
        </form>
    </dialog>
  )
}
