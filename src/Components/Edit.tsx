import React, { useEffect, useState } from 'react';
import { useEditUserMutation } from '../API/Users';

const Edit = ({ user, Onclose }) => {
    const [editUser, { isLoading }] = useEditUserMutation()
    const [name, setName] = useState('')
    const [age, setAge] = useState('')
    const [status, setStatus] = useState(true)

    useEffect(() => {
        if (user) {
            setName(user.name ?? '');
            setAge(user.age != null ? String(user.age) : '');
            setStatus(Boolean(user.status));
        }
    }, [user]);

    return (
        <dialog open={Boolean(user)}>
            <h1>Редактировать пользователя</h1>
            <form onSubmit={async (e) => {
                e.preventDefault();
                if (!user) return;
                await editUser({ id: user.id, name, age: Number(age), status }).unwrap();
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
                        {isLoading ? "Saving..." : "Save"}
                    </button>
                </div>
            </form>
        </dialog>
    );
}

export default Edit;
