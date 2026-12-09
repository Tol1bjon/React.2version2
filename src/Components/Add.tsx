import React from 'react'
import { useDispatch } from 'react-redux'

export default function Add({ open, Onclose }) {
    const dispatch = useDispatch()

    const handleSubmit = (e: any) => {
        e.preventDefault()
        const newUser = {
            id: Date.now(),
            name: 
        }
    }

  return (
    <dialog open={open} onClose={Onclose}>
        <form onSubmit={handleSubmit}>
            <input type="file" placeholder='Avatar' name='images' />
            <input type="text" placeholder='Name' name='name' />
            <input type="text" placeholder='Description' name='description' />
            <select name="priority">
                <option value="low">low</option>
                <option value="medium">medium</option>
                <option value="high">high</option>
            </select>
            <select name="isCompleted">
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
