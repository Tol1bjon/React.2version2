import { useDispatch } from 'react-redux';
import { editRA } from '../../Store/Redux';
import '../Zustand-sync/Add.css';

const Edit = ({ user, Onclose }: { user: any; Onclose: () => void }) => {
    const dispatch = useDispatch<any>();

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        const update = {
            name: e.target.name.value.trim(),
            age: Number(e.target.age.value),
            status: e.target.status.value == "true",
        };
        await dispatch(editRA({ id: user?.id, user: update }));
        Onclose();
    };

    return (
        <dialog open={Boolean(user)} className="add-dialog">
            <div className="add-header">
                <h2 className="add-title">Edit User</h2>
                <p className="add-subtitle">Update the user details below</p>
            </div>

            <form key={user?.id} onSubmit={handleSubmit} className="add-form async-form">
                <input defaultValue={user?.name} type="text" placeholder="Name" name="name" required minLength={2} maxLength={50} />
                <input defaultValue={user?.age} type="number" placeholder="Age" name="age" required min={1} max={120} />
                <select name="status" defaultValue={String(user?.status ?? false)}>
                    <option value="true">Active</option>
                    <option value="false">Inactive</option>
                </select>
                <div className="add-actions">
                    <button type="button" className="add-btn-cancel" onClick={Onclose}>Cancel</button>
                    <button type="submit" className="add-btn-save">Save</button>
                </div>
            </form>
        </dialog>
    );
};

export default Edit;
