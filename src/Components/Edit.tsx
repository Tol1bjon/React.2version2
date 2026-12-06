import React from 'react';
import { useZustand } from '../Store/Zustand';

const Edit = ({ user, Onclose }) => {
    const {editUser} = useZustand()

    const handleSubmit = (e) => {
        e.preventDefault()

        const updateUser = {
            avatar: e.target.avatar.value,
            name: e.target.name.value,
            age: e.target.age.value,
            email: e.target.email.value,
            job: e.target.job.value,
            status: e.target.status.value == "true"
        }

        editUser(user?.id, updateUser)
        Onclose()
    }

    return (
        <dialog key={user?.id} open={user} onClose={Onclose} >
            <form onSubmit={handleSubmit} key={user?.id} action="">
                <input defaultValue={user?.avatar} type="text" placeholder='Avatar' name='avatar' />
                <input defaultValue={user?.name} type="text" placeholder='Name' name='name' />
                <input defaultValue={user?.age} type="number" placeholder='Age' name='age' />
                <input defaultValue={user?.email} type="email" placeholder='Email' name='email' />
                <input defaultValue={user?.job} type="text" placeholder='Job' name='job' />
                <select name='status' defaultValue={user?.status ? "true" : "false"}>
                    <option value="true">Active</option>
                    <option value="false">Inactive</option>
                </select>
                <div className="dialog-actions">
                    <button className="cancel-btn" type='button' onClick={Onclose}>Cancel</button>
                    <button className="save-btn" type='submit'>Save</button>
                </div>
            </form>
        </dialog>
    );
}

export default Edit;
