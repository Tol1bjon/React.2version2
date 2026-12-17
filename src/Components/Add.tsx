import { useAddCard, useUsers } from '../API/Users';
import { Button } from '@/Components/ui/button';

const inputClassName =
    "h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring";

const Add = ({ open, Onclose }: any) => {
    const { data, isPending, error } = useUsers()
    const { mutate: addCard, isPending: isAdding } = useAddCard()

    const handleAdd = (e: any) => {
        e.preventDefault()
        const form = e.currentTarget
        const newCard = new FormData(form)
        addCard(newCard, {
            onSuccess: () => {
                Onclose()
                form.reset()
            }
        })
    }

    return (
        <>
            {open && <div className="fixed inset-0 z-40 bg-black/50" aria-hidden="true" />}
            <dialog
                open={open}
                className="fixed inset-0 z-50 m-auto w-[calc(100%-2rem)] max-w-md rounded-xl border border-border bg-card p-6 text-card-foreground shadow-xl"
            >
                {isPending ? (
                    <p className="text-sm text-muted-foreground">Loading...</p>
                ) : error ? (
                    <p className="text-sm text-destructive">An error has occurred: {error.message}</p>
                ) : (
                    <>
                        <div className="mb-4 space-y-1">
                            <h2 className="text-lg font-semibold tracking-tight">
                                {isAdding ? "Adding card..." : "Add card"}
                            </h2>
                            <p className="text-sm text-muted-foreground">Fill in the details to create a new card.</p>
                        </div>

                        <form onSubmit={handleAdd} className="flex flex-col gap-4">
                            <div className="space-y-1.5">
                                <label className="text-xs font-medium text-muted-foreground">Images</label>
                                <input
                                    name='images'
                                    type="file"
                                    multiple
                                    className="block w-full text-sm text-muted-foreground file:mr-3 file:rounded-md file:border-0 file:bg-secondary file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-secondary-foreground hover:file:bg-secondary/80"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-medium text-muted-foreground">Name</label>
                                <input type="text" placeholder='Name' name='name' className={inputClassName} />
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-medium text-muted-foreground">Description</label>
                                <input type="text" placeholder='Description' name='description' className={inputClassName} />
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-medium text-muted-foreground">User</label>
                                <select name="userId" className={inputClassName}>
                                    {data?.map((user: any) => (
                                        <option key={user.id} value={user.id}>{user.name}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="mt-2 flex items-center justify-end gap-2">
                                <Button type='button' variant="outline" onClick={Onclose} disabled={isAdding}>Cancel</Button>
                                <Button type='submit' disabled={isAdding}>{isAdding ? "Saving..." : "Save"}</Button>
                            </div>
                        </form>
                    </>
                )}
            </dialog>
        </>
    );
}

export default Add;
