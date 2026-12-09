import React from 'react';
import { useDispatch } from 'react-redux';
import { deleteUser } from '../Store/Redux';

const Delete = ({ user, Onclose }) => {
    const dispatch = useDispatch()

    return (
        <dialog open={user} key={user?.id}>
            <h1>Вы точна хотите удалить {user?.name}</h1>
            <div>
                <button onClick={Onclose}>No</button>
                <button onClick={() => {
                    dispatch(deleteUser(user?.id))
                    Onclose()
                }}>Yes</button>
            </div>
        </dialog>
    );
}

export default Delete;
