import React from 'react';
import { useEditCardMutation, useGetUsersQuery } from '../Store/Users';

const Edit = ({ card, Onclose }) => {
    const {data} = useGetUsersQuery(null)
    const [editCard] = useEditCardMutation()

    const handleEdit = (e: any) => {
        e.preventDefault()
        const update = {
            userId: Number(e.target.userId.value),
            name: e.target.name.value,
            description: e.target.description.value
        }
        editCard({ id: card?.id, body: update })
        Onclose()
        e.target.reset()
    }

    return (
        <dialog open={card}>
            <form onSubmit={handleEdit}>
                <input defaultValue={card?.name} type="text" placeholder='Name' name='name' />
                <input defaultValue={card?.description} type="text" placeholder='Description' name='description' />
                <select defaultValue={card?.userId} name="userId">
                    {data?.data?.map((user) => (
                        <option key={user.id} value={user?.id}>{user?.name}</option>
                    ))}
                </select>
                <div>
                    <button onClick={Onclose} type='button'>Cancel</button>
                    <button type='submit'>Save</button>
                </div>
            </form>
        </dialog>
    );
}

export default Edit;
