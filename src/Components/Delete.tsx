import React from 'react';
import { useDispatch } from 'react-redux';
import { deleteUser } from '../Store/Redux';

const Delete = ({ user, Onclose }) => {
    const dispatch = useDispatch()

    return (
        <dialog key={user?.id} open={user}>
            <h1>Are you sure you want to delete {user?.name}?</h1>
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
