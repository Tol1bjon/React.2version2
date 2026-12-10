import { useAtom } from 'jotai'
import React from 'react'
import { addUser } from '../Store/Jotai'

export default function Add({ open, Onclose }) {
    const [, addU] = useAtom(addUser)

    const handleSubmit = (e: any) => {
        e.preventDefault()
        const newUser = {
            id: Date.now(),
            name: e.target.name.value,
            age: e.target.age.value
        }
        addU(newUser)
        Onclose()
    }

  return (
    <dialog open={open}>
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder='Name' name='name' />
            <input type="number" placeholder='Age' name='age' />
            <div>
                <button type='button' onClick={Onclose}>Cancel</button>
                <button type='submit'>Save</button>
            </div>
        </form>
    </dialog>
  )
}
