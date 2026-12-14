import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import { useEffect, useState } from 'react';
import './Zustand-Sync.css';
import { dataJotaiAsync, errorJotaiAsync, getJA, loadingJotaiAsync } from '../Store/Jotai';
import Add from '../Components/Jotai-async/Add';
import Delete from '../Components/Jotai-async/Delete';
import Edit from '../Components/Jotai-async/Edit';

const JotaiAsync = () => {
    const [DataJA] = useAtom(dataJotaiAsync);
    const loading = useAtomValue(loadingJotaiAsync);
    const error = useAtomValue(errorJotaiAsync);
    const fetchUsers = useSetAtom(getJA);

    const [selectM, setSelectM] = useState<any>(null);
    const [deleteOpen, setDeleteOpen] = useState<any>(null);
    const [addOpen, setAddOpen] = useState(false);
    const [editOpen, setEditOpen] = useState<any>(null);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    return (
        <section className="zsync-page">
            <div className="zsync-header">
                <h1 className="zsync-title">Jotai Async</h1>
                <div className="zsync-header-actions">
                    <span className="zsync-count">{DataJA.length} users</span>
                    <button type="button" className="zsync-add-btn" onClick={() => setAddOpen(true)}>
                        + Добавить
                    </button>
                </div>
            </div>

            {loading && <p>Loading...</p>}
            {error && <p>{error}</p>}

            <div className="zsync-grid">
                {DataJA.map((user: any) => (
                    <article key={user.id} className="zsync-card">
                        <div className="zsync-card-top">
                            <div>
                                <h2 className="zsync-name">{user.name}</h2>
                                <span className="zsync-job">ID: {user.id}</span>
                            </div>
                        </div>

                        <div className="zsync-info">
                            <div className="zsync-info-row">
                                <span className="zsync-label">Age</span>
                                <span className="zsync-value">{user.age}</span>
                            </div>
                            <div className="zsync-info-row">
                                <span className="zsync-label">Created</span>
                                <span className="zsync-value">
                                    {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'}
                                </span>
                            </div>
                        </div>

                        <div className="zsync-card-footer">
                            <span className={user.status ? 'zsync-status active' : 'zsync-status inactive'}>
                                {user.status ? 'ACTIVE' : 'INACTIVE'}
                            </span>

                            <button onClick={() => setSelectM(user)} type="button" className="zsync-dots-btn" aria-label="More actions">
                                •••
                            </button>
                        </div>

                        {selectM?.id == user.id && (
                            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                                <h3>{selectM.name}</h3>

                                <div className="modal-actions">
                                    <button type="button" onClick={() => setSelectM(null)}>Профиль</button>
                                    <button type="button" onClick={() => {
                                        setEditOpen(user);
                                        setSelectM(null);
                                    }}>Изменение</button>
                                    <button type="button" onClick={() => {
                                        setDeleteOpen(user);
                                        setSelectM(null);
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

            {selectM && (
                <div className="modal-overlay" onClick={() => setSelectM(null)} />
            )}

            <Delete user={deleteOpen} Onclose={() => setDeleteOpen(null)} />
            <Add open={addOpen} Onclose={() => setAddOpen(false)} />
            <Edit user={editOpen} Onclose={() => setEditOpen(null)} />
        </section>
    );
};

export default JotaiAsync;
