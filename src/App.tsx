import React, { useState } from 'react';
import { useData } from './Store/Zustand';
import Info from './Components/Info';
import Add from './Components/Add';
import Edit from './Components/Edit';

const App = () => {
  const {data, deleteUser} = useData()
  const [addOpen, setAddOpen] = useState(false)
  const [editOpen, setEditOpen] = useState(null)
  const [infoOpen, setInfoOpen] = useState(null)

  return (
    <div className="app">
      <div className="top-bar">
        <button className="add-btn" onClick={() => setAddOpen(true)}>ADD USER</button>
        <input className="search-input" type="text" placeholder="Search..." />
      </div>
      <div className="cards">
        {data.map((user) => (
          <div className="card" key={user.id}>
            <div className="card-info">
              <h1>{user.name}</h1>
              <h3>{user.age}</h3>
            </div>
            <div className="card-actions">
              <button className="delete-btn" onClick={() => deleteUser(user.id)}>DELETE</button>
              <button className="edit-btn" onClick={() => setEditOpen(user)}>EDIT</button>
              <button className="info-btn" onClick={() => setInfoOpen(user)}>INFO</button>
            </div>
          </div>
        ))}
      </div>

      <Add open={addOpen} onClose={() => setAddOpen(false)}/>

      <Edit user={editOpen} onClose={() => setEditOpen(null)}/>

      <Info user={infoOpen} onClose={() => setInfoOpen(null)}/>
    </div>
  );
}

export default App;
