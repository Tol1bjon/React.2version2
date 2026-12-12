import { useAtom } from 'jotai'
import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { useDataA } from './Store/Jotai'
import { useDataZ } from './Store/Zustand'
import Delete from './Components/Delete'
import Add from './Components/Add'
import Edit from './Components/Edit'

export default function App() {
  const {Data} = useSelector((state: any) => state.data)
  const [DataA] = useAtom(useDataA)
  const {DataZ} = useDataZ()
  const [deleteOpen, setDeleteOpen] = useState(null)
  const [addOpen, setAddOpen] = useState(false)
  const [editOpen, setEditOpen] = useState(null)

  const arr = Data.map((user: any) => {
    const zustand = DataZ.find((item: any) => user.id == item.id)
    const jotai = DataA.find((item: any) => user.id == item.id)

    return { ...zustand, ...jotai, ...user }
  })

  return (
    <div>
      <Delete user={deleteOpen} Onclose={() => setDeleteOpen(null)}/>
      <Add open={addOpen} Onclose={() => setAddOpen(false)}/>
      <Edit user={editOpen} Onclose={() => setEditOpen(null)}/>




        <button onClick={() => setAddOpen(true)}>ADD USER</button>

      {arr.map((user: any) => (
        <div key={user.id}>
          <h1>{user.name}</h1>
          <h3>{user.job}</h3>
          <h3>{user.status ? "ACTIVE" : "INACTIVE"}</h3>
          <button onClick={() => setDeleteOpen(user)}>Delete</button>
          <button onClick={() => setEditOpen(user)}>Edit</button>
          <button>View</button>
        </div>
      ))}
    </div>
  )
}
