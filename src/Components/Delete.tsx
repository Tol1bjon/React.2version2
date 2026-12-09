import React from 'react'
import { useDispatch } from 'react-redux'
import { deleteCard } from '../Store/Redux'

export default function Delete({ user, Onclose }) {
    const dispatch = useDispatch()

  return (
    <dialog open={user} key={user?.id}>
        <h1>Вы уверенны что хотите удалить карточку - "{user?.name}"</h1>
        <div>
            <button onClick={Onclose}>No</button>
            <button onClick={() => {
                dispatch(deleteCard(user?.id))
                Onclose()
            }}>Yes</button>
        </div>
    </dialog>
  )
}
