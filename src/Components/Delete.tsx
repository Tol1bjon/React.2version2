import { useAtom } from 'jotai'
import React from 'react'
import { deleteData } from '../Store/Jotai'

export default function Delete({ user, Onclose }) {
  const [, deleteU] = useAtom(deleteData)

  return (
    <dialog open={user}>
        <h1>Are you absolutely sure you want to delete {user?.name}?</h1>
        <button onClick={Onclose}>No</button>
        <button onClick={() => {
          deleteU(user?.id)
          Onclose()
        }}>Yes</button>
    </dialog>
  )
}
