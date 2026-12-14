import { useDispatch } from 'react-redux';
import { addRA } from '../../Store/Redux';
import '../Zustand-sync/Add.css';

const Add = ({ open, Onclose }: { open: boolean; Onclose: () => void }) => {
    const dispatch = useDispatch<any>();

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        const newUser = {
            name: e.target.name.value.trim(),
            age: Number(e.target.age.value),
            status: e.target.status.value == "true",
        };
        await dispatch(addRA(newUser));
        e.target.reset();
        Onclose();
    };

    return (
        <dialog open={open} className="add-dialog">
            <div className="add-header">
                <h2 className="add-title">Add User</h2>
                <p className="add-subtitle">Fill in the user details below</p>
            </div>

            <form onSubmit={handleSubmit} className="add-form async-form">
                <input type="text" placeholder="Name" name="name" required minLength={2} maxLength={50} />
                <input type="number" placeholder="Age" name="age" required min={1} max={120} />
                <select name="status" defaultValue="true">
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

export default Add;
