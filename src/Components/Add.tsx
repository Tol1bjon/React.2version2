import { useSetAtom } from 'jotai'
import React from 'react'
import { AddData } from '../Store/Jotai'

export default function Add({ open, Onclose }: any) {
    const addU = useSetAtom(AddData)

    const handleSubmit = (e: any) => {
        e.preventDefault()
        const newUser = {
            name: e.target.name.value,
            age: Number(e.target.age.value),
        }
        addU(newUser)
        Onclose()
        e.target.reset()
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
