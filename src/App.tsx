import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { editStatusUser, getCards, getStats, getUsers } from './Store/Redux'
import Delete from './Components/Delete'
import Add from './Components/Add'
import Edit from './Components/Edit'
import Info from './Components/Info'

export default function App() {
  const [deleteOpen, setDeleteOpen] = useState(null)
  const [addOpen, setAddOpen] = useState(false)
  const [editOpen, setEditOpen] = useState(null)
  const [infoOpen, setInfoOpen] = useState(null)
  const dispatch = useDispatch()
  const { Cards, Stats } = useSelector((state: any) => state.data)

  useEffect(() => {
    dispatch(getCards())
    dispatch(getStats())
  }, [dispatch])

  return (
    <div>
      <Delete user={deleteOpen} Onclose={() => setDeleteOpen(null)}/>
      <Add open={addOpen} Onclose={() => setAddOpen(false)}/>
      <Edit card={editOpen} Onclose={() => setEditOpen(null)}/>
      <Info user={infoOpen} Onclose={() => setInfoOpen(null)}/>



        {Stats && (
          <div>
            <h2>Статистика</h2>
            <p>Всего: {Stats.total}</p>
            <p>Выполнено: {Stats.completed}</p>
            <p>Активных: {Stats.active}</p>
            <p>Просрочено: {Stats.overdue}</p>
          </div>
        )}


        <h1>Cards</h1>
      <button onClick={() => setAddOpen(true)}>ADD CARD</button>
      {Cards.map((card: any) => (
        <div key={card.id}>
          <h1>{card.name}</h1>
          <h3>{card.description}</h3>
          <p>{card.isCompleted ? "Выполнено" : "Не выполнено"}</p>
          <button onClick={() => dispatch(editStatusUser(card.id))}>{card.isCompleted ? "Вернуть в активные" : "Отметить выполненной"}</button>
          <button onClick={() => setDeleteOpen(card)}>DELETE</button>
          <button onClick={() => setEditOpen(card)}>EDIT</button>
          <button onClick={() => setInfoOpen(card)}>INFO</button>
        </div>
      ))}
    </div>
  )
}
