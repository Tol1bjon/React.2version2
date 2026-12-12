import { useSetAtom } from 'jotai'
import React from 'react'
import { useDispatch } from 'react-redux'
import { AddAtom } from '../Store/Jotai'
import { useDataZ } from '../Store/Zustand'
import { AddR } from '../Store/Redux'

export default function Add({ open, Onclose }) {
  const dispatch = useDispatch()
  const AddA = useSetAtom(AddAtom)
  const {AddZ} = useDataZ()

  const handleAdd = (e: any) => {
    const Id = Date.now()
    e.preventDefault()
    const newUser = {
      id: Id,
      name: e.target.name.value,
      job: e.target.job.value,
      status: e.target.status.value == "true"
    }
    Onclose()
    e.target.reset()
    dispatch(AddR(newUser))
    AddA(newUser)
    AddZ(newUser)
  }

  return (
    <dialog open={open}>
      <form onSubmit={handleAdd}>
        <input type="text" placeholder='Name' name='name' />
        <input type="text" placeholder='Job' name='job' />
        <select name="status">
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
