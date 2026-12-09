import React from 'react';
import { useDispatch } from 'react-redux';
import { addUser } from '../Store/Redux';

const Add = ({ open, Onclose }) => {
    const dispatch = useDispatch()

    const handleSubmit = (e) => {
        e.preventDefault()
        const newUser = {
            name: e.target.name.value,
            age: Number(e.target.age.value),
            status: e.target.status.value === "true"
        }
        dispatch(addUser(newUser))
        Onclose()
    }

    return (
        <dialog open={open}>
            <form onSubmit={handleSubmit}>
                <input type="text" name='name' placeholder='Name' />
                <input type="number" name='age' placeholder='Age' />
                <select name="status">
                    <option value="true">ACTIVE</option>
                    <option value="false">INACTIVE</option>
                </select>
                <div>
                    <button type='button' onClick={Onclose}>Cancel</button>
                    <button type='submit'>Save</button>
                </div>
            </form>
        </dialog>
    );
}

export default Add;
