import { useDispatch } from 'react-redux';
import { editR } from '../../Store/Redux';
import '../Zustand-sync/Add.css';

const Edit = ({ user, Onclose }: { user: any; Onclose: () => void }) => {
    const dispatch = useDispatch();

    const handleSubmit = (e: any) => {
        e.preventDefault();
        const update = {
            id: user?.id,
            name: e.target.name.value,
            age: Number(e.target.age.value),
            city: e.target.city.value,
            job: e.target.job.value,
            email: e.target.email.value,
            status: e.target.status.value == "true",
        };
        dispatch(editR(update));
        Onclose();
    };

    return (
        <dialog open={Boolean(user)} className="add-dialog">
            <div className="add-header">
                <h2 className="add-title">Edit User</h2>
                <p className="add-subtitle">Update the user details below</p>
            </div>

            <form key={user?.id} onSubmit={handleSubmit} className="add-form">
                <input defaultValue={user?.name} type="text" placeholder="Name" name="name" />
                <input defaultValue={user?.age} type="number" placeholder="Age" name="age" />
                <input defaultValue={user?.city} type="text" placeholder="City" name="city" />
                <input defaultValue={user?.job} type="text" placeholder="Job" name="job" />
                <input defaultValue={user?.email} type="email" placeholder="Email" name="email" />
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
