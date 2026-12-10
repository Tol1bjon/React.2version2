import React from 'react'
import { useDispatch } from 'react-redux'
import { addImages } from '../Store/Redux'

export default function AddImage({ card, Onclose }) {
    const dispatch = useDispatch()

    const handleSubmit = (e: any) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        dispatch(addImages({ id: card?.id, formData: formData }))
        Onclose()
    }

  return (
    <dialog open={card}>
        <form onSubmit={handleSubmit} key={card?.id}>
            <input type="file" name='images' multiple required />
            <button type='submit'>Добавить изображения</button>
            <button type='button' onClick={Onclose}>Закрыть</button>
        </form>
    </dialog>
  )
}
