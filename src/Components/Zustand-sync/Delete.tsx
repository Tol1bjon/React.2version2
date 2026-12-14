import React from 'react';
import { ZustandStoreSync } from '../../Store/Zustand';
import './Delete.css';

const Delete = ({ user, Onclose }) => {
    const {deleteZ} = ZustandStoreSync()

    return (
        <dialog open={user} className="delete-dialog">
            <div className="delete-dialog-body">
                <div className="delete-icon" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 6h18" />
                        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                    </svg>
                </div>

                <h1 className="delete-title">{user?.name}</h1>
                <p className="delete-subtitle">Are you sure you want to delete this user?</p>

                <div className="delete-actions">
                    <button className="delete-btn-cancel" onClick={Onclose}>Cancel</button>
                    <button className="delete-btn-confirm" onClick={() => {
                        deleteZ(user?.id)
                        Onclose()
                    }}>Delete</button>
                </div>
            </div>
        </dialog>
    );
}

export default Delete;
