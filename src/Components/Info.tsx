import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { deleteImages, getCartById } from '../Store/Redux'
import AddImage from './AddImage'

export default function Info({ user, Onclose }) {
    const dispatch = useDispatch()
    const [details, setDetails] = useState<any>(null)
    const [addImage, setAddImage] = useState(null)

    useEffect(() => {
        const getInfo = async() => {
            setDetails(null)
            try {
                const result = await dispatch(getCartById(user.id)).unwrap()
                setDetails(result)
            } catch (error) {
                console.log(error)
            }
        }
        getInfo()
    }, [dispatch, user?.id])

  return (
    <dialog open={Boolean(user)}>

        <AddImage card={addImage} Onclose={() => setAddImage(null)}/>

        <h1>INFO: {details?.name}</h1>
        <p>{details?.description}</p>
        <p>{details?.isCompleted ? 'Выполнено' : 'Не выполнено'}</p>
        {details?.images?.map((image: any) => (
            <div key={user?.id}>
                <img src={image.url} alt="" />
                <button onClick={() => dispatch(deleteImages(image.id))}>Удалить изображение</button>
            </div>
        ))}
        <button onClick={() => setAddImage(details)}>ADD IMGAGE</button>
        <button onClick={Onclose}>Cancel</button>
    </dialog>
  )
}
