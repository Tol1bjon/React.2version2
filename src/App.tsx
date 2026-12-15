import React, { useState } from 'react';
import { useGetUsersQuery } from './API/Users';
import Delete from './Components/Delete';
import Add from './Components/Add';
import Edit from './Components/Edit';

const App = () => {
  const {data} = useGetUsersQuery(null)
  const [deleteOpen, setDeleteOpen] = useState(null)
  const [addOpen, setAddOpen] = useState(false)
  const [editOpen, setEditOpen] = useState(null)

  return (
    <div>
      <button onClick={() => setAddOpen(true)}>Add</button>
      <Add open={addOpen} Onclose={() => setAddOpen(false)}/>
      <Edit user={editOpen} Onclose={() => setEditOpen(null)}/>
      <Delete user={deleteOpen} Onclose={() => setDeleteOpen(null)}/>


      {data?.data?.map((user) => (
        <div key={user.id}>
          <h1>{user.name}</h1>
          <h3>{user.description}</h3>
          <h3>{user.isCompleted ? "ACTIVE" : "INACTIVE"}</h3>
          <h4>{user.dueDate}</h4>
          <button onClick={() => setDeleteOpen(user)}>Delete</button>
          <button onClick={() => setEditOpen(user)}>Edit</button>
          <button>View</button>
          <br /><br />
        </div>
      ))}
    </div>
  );
}

export default App;
