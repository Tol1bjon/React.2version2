import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getCards } from './Store/Redux'
import Delete from './Components/Delete'
import Add from './Components/Add'

export default function App() {
  const [deleteOpen, setDeleteOpen] = useState(null)
  const [addOpen, setAddOpen] = useState(false)
  const dispatch = useDispatch()
  const { Data } = useSelector((state: any) => state.data)

  useEffect(() => {
    dispatch(getCards())
  }, [])

  return (
    <div>
      <button onClick={() => setAddOpen(true)}>ADD USERS</button>

      <Delete user={deleteOpen} Onclose={() => setDeleteOpen(null)}/>
      <Add open={addOpen} Onclose={() => setAddOpen(false)}/>

      {Data.map((card: any) => (
        <div>
          <h1>{card.name}</h1>
          <h3>{card.isCompleted ? "ACTIVE" : "INACTIVE"}</h3>
          <h3>{card.priority}</h3>
          <p>{card.description}</p>
          <div>
            <button onClick={() => setDeleteOpen(card)}>DELETE</button>
            <button>EDIT</button>
            <button>INFO</button>
          </div>
        </div>
      ))}
    </div>
  )
}
