import { useSetAtom } from 'jotai'
import React from 'react'
import { useDispatch } from 'react-redux'
import { DeleteAtom } from '../Store/Jotai'
import { useDataZ } from '../Store/Zustand'
import { DeleteR } from '../Store/Redux'

export default function Delete({ user, Onclose }) {
    const dispatch = useDispatch()
    const DeleteA = useSetAtom(DeleteAtom)
    const {DeleteZ} = useDataZ()

    const handleDelete = () => {
        dispatch(DeleteR(user?.id))
        DeleteA(user?.id)
        DeleteZ(user?.id)
        Onclose()
    }

  return (
    <dialog open={user}>
        <h1>Are you sure you want to delete {user?.name}?</h1>
        <div>
            <button onClick={Onclose}>No</button>
            <button onClick={handleDelete}>Yes</button>
        </div>
    </dialog>
  )
}
