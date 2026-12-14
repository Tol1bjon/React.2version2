import { useDispatch } from 'react-redux';
import { addR } from '../../Store/Redux';
import '../Zustand-sync/Add.css';

const Add = ({ open, Onclose }: { open: boolean; Onclose: () => void }) => {
    const dispatch = useDispatch();

    const handleSubmit = (e: any) => {
        e.preventDefault();
        const newUser = {
            id: Date.now(),
            name: e.target.name.value,
            age: Number(e.target.age.value),
            city: e.target.city.value,
            job: e.target.job.value,
            email: e.target.email.value,
            status: e.target.status.value == "true",
        };
        dispatch(addR(newUser));
        e.target.reset();
        Onclose();
    };

    return (
        <dialog open={open} className="add-dialog">
            <div className="add-header">
                <h2 className="add-title">Add User</h2>
                <p className="add-subtitle">Fill in the user details below</p>
            </div>

            <form onSubmit={handleSubmit} className="add-form">
                <input type="text" placeholder="Name" name="name" />
                <input type="number" placeholder="Age" name="age" />
                <input type="text" placeholder="City" name="city" />
                <input type="text" placeholder="Job" name="job" />
                <input type="email" placeholder="Email" name="email" />
                <select name="status">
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
