import { useAtom } from 'jotai'
import React, { useState } from 'react'
import { Data } from './Store/Jotai'
import Delete from './Components/Delete'
import Add from './Components/Add'
import Edit from './Components/Edit'

export default function App() {
  const [users] = useAtom(Data)
  const [deleteOpen, setDeleteOpen] = useState(null)
  const [addOpen, setAddOpen] = useState(false)
  const [editOpen, setEditOpen] = useState(null)

  return (
    <div>
      <Delete user={deleteOpen} Onclose={() => setDeleteOpen(null)}/>
      <Add open={addOpen} Onclose={() => setAddOpen(false)}/>
      <Edit user={editOpen} Onclose={() => setEditOpen(null)}/>
      
      <button onClick={() => setAddOpen(true)}>ADD USER</button>
      {users.map((user) => (
        <div key={user.id}>
          <h1>{user.name}</h1>
          <p>{user.age}</p>
          <button style={{backgroundColor: "red"}} onClick={() => setDeleteOpen(user)}>DELETE</button>
          <button style={{backgroundColor: "blue"}} onClick={() => setEditOpen(user)}>EDIT</button>
          <button>INFO</button>
          <br /><br />
        </div>
      ))}
    </div>
  )
}
