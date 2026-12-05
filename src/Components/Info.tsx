import React from 'react';

const Info = ({ user, onClose }) => {
    return (
        <dialog open={user} key={user?.id}>
            <h1>INFO USER</h1>
            <h3>{user?.name}</h3>
            <h3>{user?.age}</h3>
            <div className="dialog-actions">
                <button className="cancel-btn" onClick={onClose}>Cancel</button>
            </div>
        </dialog>
    );
}

export default Info;
