import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getData } from './Store/Redux';
import Delete from './Components/Delete';
import Add from './Components/Add';
import Edit from './Components/Edit';

const App = () => {
  const dispatch = useDispatch()
  const [deleteOpen, setDeleteOpen] = useState(null)
  const [addOpen, setAddOpen] = useState(false)
  const [editOpen, setEditOpen] = useState(null)
  const { Data } = useSelector((state: any) => state.data)

  useEffect(() => {
    dispatch(getData())
  }, [])

  return (
    <div>
      <Delete user={deleteOpen} Onclose={() => setDeleteOpen(null)}/>
      <Add open={addOpen} Onclose={() => setAddOpen(false)}/>
      <Edit user={editOpen} Onclose={() => setEditOpen(null)}/>

      <button onClick={() => setAddOpen(true)}>ADD USER</button>
      {Data.map((user: any) => (
        <div key={user.id}>
          <h1>{user.name}</h1>
          <h3>{user.age}</h3>
          <h3>{user.status ? "ACTIVE" : "INACTIVE"}</h3>
          <button onClick={() => setDeleteOpen(user)}>DELETE</button>
          <button onClick={() => setEditOpen(user)}>EDIT</button>
        </div>
      ))}
    </div>
  );
}

export default App;
