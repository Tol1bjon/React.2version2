import React from 'react';
import { useData } from '../Store/Zustand';

const Edit = ({ user, onClose }) => {
    const { editUser } = useData();

    const handleEdit = (e) => {
        e.preventDefault();
        const newUser = {
            id: user.id,
            name: e.target.name.value,
            age: e.target.age.value
        };
        editUser(newUser);
        onClose();
    };

    return (
        <dialog open={user}>
            <form key={user?.id} action="" onSubmit={handleEdit}>
                <input defaultValue={user?.name} type="text" name='name' placeholder='Name' />
                <input defaultValue={user?.age} type="number" name='age' placeholder='Age' />
                <div className="dialog-actions">
                    <button className="save-btn" type='submit'>Save</button>
                    <button className="cancel-btn" type='button' onClick={onClose}>Cancel</button>
                </div>
            </form>
        </dialog>
    );
}

export default Edit;
