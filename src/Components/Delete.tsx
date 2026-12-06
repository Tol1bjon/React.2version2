import React from 'react';
import { useZustand } from '../Store/Zustand';

const Delete = ({ user, Onclose }) => {
    const { deleteUser } = useZustand()

    return (
        <dialog open={user} key={user?.id} onClose={Onclose}>
            <h1>Are you sure you want to delete {user?.name}?</h1>
            <div className="dialog-actions">
                <button className="cancel-btn" onClick={Onclose}>No</button>
                <button className="delete-btn" onClick={() =>{
                    deleteUser(user?.id)
                    Onclose()
                }}>Yes</button>
            </div>
        </dialog>
    );
}

export default Delete;
