import React, { useState } from 'react';
import { useAddUserMutation } from '../API/Users';

const Add = ({ open, Onclose }) => {
    const [addUser, { isLoading }] = useAddUserMutation()
    const [name, setName] = useState('')
    const [age, setAge] = useState('')
    const [status, setStatus] = useState(true)

    return (
        <dialog open={open}>
            <h1>Добавить пользователя</h1>
            <form onSubmit={async (e) => {
                e.preventDefault();
                await addUser({ name, age: Number(age), status }).unwrap();
                setName('');
                setAge('');
                setStatus(true);
                Onclose();
            }}>
                <div>
                    <input
                        type="text"
                        placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <input
                        type="number"
                        placeholder="Age"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>
                        <input
                            type="checkbox"
                            checked={status}
                            onChange={(e) => setStatus(e.target.checked)}
                        />
                        Active
                    </label>
                </div>
                <div>
                    <button type="button" onClick={Onclose}>Cancel</button>
                    <button type="submit" disabled={isLoading}>
                        {isLoading ? "Adding..." : "Add"}
                    </button>
                </div>
            </form>
        </dialog>
    );
}

export default Add;
