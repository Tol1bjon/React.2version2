import React from 'react';
import { useDispatch } from 'react-redux';
import { editUser } from '../Store/Redux';

const Edit = ({ user, Onclose }) => {
    const dispatch = useDispatch()

    const handleSubmit = (e) => {
        e.preventDefault()
        const updateUser = {
            ...user,
            name: e.target.name.value,
            age: e.target.age.value
        }
        dispatch(editUser(updateUser))
        Onclose()
    }

    return (
        <dialog open={user} onClose={Onclose} key={user?.id}>
            <form key={user?.id} onSubmit={handleSubmit}>
                <h1>EDIT USER</h1>
                <input defaultValue={user?.name} name='name' type="text" placeholder='Name' />
                <input defaultValue={user?.age} name='age' type="number" placeholder='Age' />
                <div>
                    <button type='button' onClick={Onclose}>Cancel</button>
                    <button type='submit'>Save</button>
                </div>
            </form>
        </dialog>
    );
}

export default Edit;
