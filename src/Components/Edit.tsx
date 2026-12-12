import { useSetAtom } from 'jotai'
import React from 'react'
import { useDispatch } from 'react-redux'
import { EditAtom } from '../Store/Jotai'
import { useDataZ } from '../Store/Zustand'
import { EditR } from '../Store/Redux'

export default function Edit({ user, Onclose }) {
  const dispatch = useDispatch()
  const EditA = useSetAtom(EditAtom)
  const {EditZ} = useDataZ()

  const handleEdit = (e: any) => {
    e.preventDefault()
    const update = {
      id: user.id,
      name: e.target.name.value,
      job: e.target.job.value,
      status: e.target.status.value == "true"
    }
    Onclose()
    dispatch(EditR(update))
    EditA(update)
    EditZ(update)
  }

  return (
    <dialog open={user}>
      <form onSubmit={handleEdit}>
        <input defaultValue={user?.name} type="text" placeholder='Name' name='name' />
        <input defaultValue={user?.job} type="text" placeholder='Job' name='job' />
        <select defaultValue={String(user?.status ?? false)} name="status">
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
