import React from 'react';

const Info = ({ user, Onclose }) => {
    return (
        <dialog key={user?.id} open={user} onClose={Onclose}>
            <img src={user?.avatar} alt="" />
            <h1>{user?.name}</h1>
            <h3>{user?.age}</h3>
            <h3>{user?.email}</h3>
            <h3>{user?.status ? "ACTIVE" : "INACTIVE"}</h3>
            <h3>{user?.job}</h3>
            <div className="dialog-actions">
                <button className="cancel-btn" onClick={Onclose}>Cancel</button>
            </div>
        </dialog>
    );
}

export default Info;
