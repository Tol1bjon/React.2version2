import React from 'react';
import { useZustand } from '../Store/Zustand';

const Add = ({ open, Onclose }) => {
    const { addUser } = useZustand()

    const handleSubmit = (e) => {
        e.preventDefault()
        const newUser = {
            avatar: e.target.avatar.value,
            name: e.target.name.value,
            age: e.target.age.value,
            email: e.target.email.value,
            job: e.target.job.value,
            status: e.target.status.value == "true"
        }

        addUser(newUser)
        Onclose()
        e.target.reset()
    }

    return (
        <dialog open={open} onClose={Onclose}>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder='Avatar' name='avatar' />
                <input type="text" placeholder='Name' name='name' />
                <input type="number" placeholder='Age' name='age' />
                <input type="email" placeholder='Email' name='email' />
                <input type="text" placeholder='Job' name='job' />
                <select name='status'>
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

export default Add;
