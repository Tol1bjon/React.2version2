import React from 'react';
import { useDispatch } from 'react-redux';
import { addUser } from '../Store/Redux';

const Add = ({ Open, Onclose }) => {
    const dispatch = useDispatch()

    const handleSubmit = (e) => {
        e.preventDefault()
        const newUser = {
            id: Date.now(),
            name: e.target.name.value,
            age: e.target.age.value
        }
        dispatch(addUser(newUser))
        Onclose()
    }

    return (
        <dialog open={Open} onClose={Onclose}>
            <form onSubmit={handleSubmit}>
                <h1>ADD USER</h1>
                <input name='name' type="text" placeholder='Name' />
                <input name='age' type="number" placeholder='Age' />
                <div>
                    <button type='button' onClick={Onclose}>Cancel</button>
                    <button type='submit'>Save</button>
                </div>
            </form>
        </dialog>
    );
}

export default Add;
