import React from 'react';
import { useDeleteCardMutation } from '../Store/Users';

const Delete = ({ user, Onclose }) => {
    const [deleteUser] = useDeleteCardMutation()

    return (
        <dialog open={user}>
            <h1>Вы точна хотите удалить эту карточку?</h1>
            <div>
                <button onClick={Onclose}>No</button>
                <button onClick={() => {
                    deleteUser(user?.id)
                    Onclose()
                }}>Yes</button>
            </div>
        </dialog>
    );
}

export default Delete;
