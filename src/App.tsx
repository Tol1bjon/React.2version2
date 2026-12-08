import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import Delete from './Components/Delete';
import View from './Components/View';
import Add from './Components/Add';
import Edit from './Components/Edit';

const App = () => {
  const [deleteOpen, setDeleteOpen] = useState(null)
  const [viewOpen, setViewOpen] = useState(null)
  const [addOpen, setAddOpen] = useState(false)
  const [editOpen, setEditOpen] = useState(null)
  const { Data } = useSelector((state: any) => state.data)

  return (
    <div>
      <Delete user={deleteOpen} Onclose={() => setDeleteOpen(null)}/>
      <View user={viewOpen} Onclose={() => setViewOpen(null)}/>
      <Add Open={addOpen} Onclose={() => setAddOpen(false)}/>
      <Edit user={editOpen} Onclose={() => setEditOpen(null)}/>
      

      <button onClick={() => setAddOpen(true)}>ADD USER</button>

      {Data.map((user) => (
        <div key={user.id}>
          <h1>{user.name}</h1>
          <h3>{user.age}</h3>
          <button onClick={() => setDeleteOpen(user)}>DELETE</button>
          <button onClick={() => setEditOpen(user)}>EDIT</button>
          <button onClick={() => setViewOpen(user)}>VIEW</button>
        </div>
      ))}
    </div>
  );
}

export default App;
