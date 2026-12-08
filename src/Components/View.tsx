import React from 'react';

const View = ({ user, Onclose }) => {
    return (
        <dialog key={user?.id} open={user} onClose={Onclose}>
            <h1>View Profile</h1>
            <h3>Name: {user?.name}</h3>
            <h3>Age: {user?.age}</h3>
            <button onClick={Onclose}>Cancel</button>
        </dialog>
    );
}

export default View;
