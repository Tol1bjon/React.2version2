import React from 'react';
import { useAddCardMutation, useGetUsersQuery } from '../Store/Users';

const Add = ({ open, Onclose }) => {
    const {data} = useGetUsersQuery(null)
    const [addCard] = useAddCardMutation()

    const handleAdd = (e: any) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        addCard(formData)
        e.currentTarget.reset()
        Onclose()
    }

    return (
        <dialog open={open}>
            <form onSubmit={handleAdd}>
                <input type="file" multiple name='images' />
                <input type="text" placeholder='Name' name='name' />
                <input type="text" placeholder='Description' name='description' />
                <select name="userId">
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

export default Add;
