import { useState } from 'react';
import { ZustandStoreSync } from '../Store/Zustand';
import './Zustand-Sync.css';
import Delete from '../Components/Zustand-sync/Delete';
import Add from '../Components/Zustand-sync/Add';
import Edit from '../Components/Zustand-sync/Edit';

interface User {
    id: number;
    name: string;
    job: string;
    age: number;
    city: string;
    email: string;
    status: boolean;
}

const ZustandSync = () => {
    const { DataZ } = ZustandStoreSync() as { DataZ: User[] };
    const [selectM, setSelectM] = useState(null)
    const [deleteOpen, setDeleteOpen] = useState(null)
    const [addOpen, setAddOpen] = useState(false)
    const [editOpen, setEditOpen] = useState(null)

    return (
        <section className="zsync-page">
            <div className="zsync-header">
                <h1 className="zsync-title">Zustand Sync</h1>
                <div className="zsync-header-actions">
                    <span className="zsync-count">{DataZ.length} users</span>
                    <button type="button" className="zsync-add-btn" onClick={() => setAddOpen(true)}>
                        + Добавить
                    </button>
                </div>
            </div>

            <div className="zsync-grid">
                {DataZ.map((user) => (
                    <article key={user.id} className="zsync-card">
                        <div className="zsync-card-top">
                            <div>
                                <h2 className="zsync-name">{user.name}</h2>
                                <span className="zsync-job">{user.job}</span>
                            </div>
                        </div>

                        <div className="zsync-info">
                            <div className="zsync-info-row">
                                <span className="zsync-label">Age</span>
                                <span className="zsync-value">{user.age}</span>
                            </div>
                            <div className="zsync-info-row">
                                <span className="zsync-label">City</span>
                                <span className="zsync-value">{user.city}</span>
                            </div>
                            <div className="zsync-info-row">
                                <span className="zsync-label">Email</span>
                                <span className="zsync-value">{user.email}</span>
                            </div>
                        </div>

                        <div className="zsync-card-footer">
                            <span className={ user.status ? 'zsync-status active' : 'zsync-status inactive'}>
                                {user.status ? 'ACTIVE' : 'INACTIVE'}
                            </span>

                            <button onClick={() => setSelectM(user)} type="button" className="zsync-dots-btn" aria-label="More actions">
                                •••
                            </button>
                        </div>

                        {selectM?.id === user.id && (
                            <div className="modal-content">
                                <h3>{selectM.name}</h3>

                                <div className="modal-actions">
                                    <button type="button" onClick={() => {/* открыть профиль */}}>Профиль</button>
                                    <button type="button" onClick={() => {
                                        setEditOpen(user)
                                        setSelectM(null)
                                    }}>Изменение</button>
                                    <button type="button" onClick={() => {
                                        setDeleteOpen(user)
                                        setSelectM(null)
                                    }}>Удаление</button>
                                </div>

                                <button type="button" className="modal-close-btn" onClick={() => setSelectM(null)}>
                                    Закрыть
                                </button>
                            </div>
                        )}
                    </article>
                ))}
            </div>




            <Delete user={deleteOpen} Onclose={() => setDeleteOpen(null)}/>
            <Add open={addOpen} Onclose={() => setAddOpen(false)}/>
            <Edit user={editOpen} Onclose={() => setEditOpen(null)}/>
        </section>
    );
};

export default ZustandSync;
