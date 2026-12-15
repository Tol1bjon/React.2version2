import React from 'react';
import { useDeleteUserMutation } from '../API/Users';

const Delete = ({ user, Onclose }) => {
    const [deleteUser, {isLoading}] = useDeleteUserMutation()

    return (
        <dialog open={user}>
            <h1>Вы точна хотите удалить карточку?</h1>
            <div>
                <button onClick={Onclose}>No</button>
                <button disabled={isLoading} onClick={async () => {
                    await deleteUser(user.id).unwrap();
                    Onclose();
                }}>{isLoading ? "Deleting..." : "Yes"}</button>
            </div>
        </dialog>
    );
}

export default Delete;
