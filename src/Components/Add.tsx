import React, { useState } from 'react';
import { useData } from '../Store/Zustand';

const Add = ({ open, onClose }) => {
    const { addUser } = useData();
    const [name, setName] = useState('');
    const [age, setAge] = useState('');

    const handleSave = () => {
        const newUser = {
            id: Date.now(),
            name: name,
            age: age
        };

        addUser(newUser);
        onClose();
        setName('');
        setAge('');
    };

    return (
        <dialog open={open}>
            <input onChange={(e) => setName(e.target.value)} value={name} type="text" placeholder='Name' />
            <input onChange={(e) => setAge(e.target.value)} value={age} type="number" placeholder='Age' />
            <div className="dialog-actions">
                <button className="save-btn" onClick={handleSave}>Save</button>
                <button className="cancel-btn" onClick={onClose}>Cancel</button>
            </div>
        </dialog>
    );
}

export default Add;
