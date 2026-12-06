import React, { useEffect, useState } from 'react';
import { useZustand } from './Store/Zustand';
import Delete from './Components/Delete';
import Info from './Components/Info';
import Add from './Components/Add';
import Edit from './Components/Edit';

const App = () => {
  const [delOpen, setDelOpen] = useState(null)
  const [infoOpen, setInfoOpen] = useState(null)
  const [addOpen, setAddOpen] = useState(false)
  const [editOpen, setEditOpen] = useState(null)
  const [search, setSearch] = useState('')
  const [select, setSelect] = useState('')
  const { dataList, getUsers } = useZustand() 

  useEffect(() => {
    const timer = setTimeout(() => {
      getUsers({search, select})
    }, 500)

    return () => clearTimeout(timer)
  }, [search, select])

  return (
    <div className="app">
      <Add open={addOpen} Onclose={() => setAddOpen(false)}/>
      <Edit user={editOpen} Onclose={() => setEditOpen(null)}/>

      <div className="top-bar">
        <button className="add-btn" onClick={() => setAddOpen(true)}>ADD USER</button>
        <input value={search} onChange={(e) => setSearch(e.target.value)} className="search-input" type="text" placeholder='Search...' />
        <select value={select} onChange={(e) => setSelect(e.target.value)} className="filter-select">
          <option value="">All</option>
          <option value="true">Active</option>
          <option value="false">Inactive</option>
        </select>
      </div>
      <div className="cards">
        {dataList.map((user) => (
          <div className="card">
            <img src={user.avatar} alt="" />
            <h1>{user.name}</h1>
            <h3>{user.age}</h3>
            <h3>{user.email}</h3>
            <h3>{user.status ? "ACTIVE" : "INACTIVE"}</h3>
            <h3>{user.job}</h3>
            <div className="card-actions">
              <button className="delete-btn" onClick={() => setDelOpen(user)}>DELETE</button>
              <button className="edit-btn" onClick={() => setEditOpen(user)}>EDIT</button>
              <button className="info-btn" onClick={() => setInfoOpen(user)}>INFO</button>
            </div>
          </div>
        ))}
      </div>
      
      <Delete user={delOpen} Onclose={() => setDelOpen(null)}/>
      <Info user={infoOpen} Onclose={() => setInfoOpen(null)}/>
    </div>
  );
}

export default App;
