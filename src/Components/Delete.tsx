import { useAtom } from 'jotai'
import React from 'react'
import { deleteUser } from '../Store/Jotai'

export default function Delete({ user, Onclose }: any) {
    const [_, deleteU] = useAtom(deleteUser)

  return (
    <dialog open={user}>
        <h1>Are you sure you want to delete {user?.name}?</h1>
        <div>
            <button onClick={Onclose}>No</button>
            <button onClick={() => {
                deleteU(user.id)
                Onclose()
            }}>Yes</button>
        </div>
    </dialog>
  )
}
