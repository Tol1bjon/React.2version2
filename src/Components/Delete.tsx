import { useDeleteCard } from '../API/Users';
import { Button } from '@/Components/ui/button';

const Delete = ({ card, Onclose }: any) => {
    const { mutate: deleteUser, isPending: isDeleting } = useDeleteCard()

    return (
        <>
            {card && <div className="fixed inset-0 z-40 bg-black/50" aria-hidden="true" />}
            <dialog
                open={Boolean(card)}
                className="fixed inset-0 z-50 m-auto w-[calc(100%-2rem)] max-w-sm rounded-xl border border-border bg-card p-6 text-card-foreground shadow-xl"
            >
                <div className="space-y-1.5">
                    <h2 className="text-base font-semibold tracking-tight">
                        {isDeleting ? "Deleting card..." : "Are you sure you want to delete this card?"}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                        {isDeleting ? "Please wait while the card is being deleted." : "This action cannot be undone."}
                    </p>
                </div>

                <div className="mt-5 flex items-center justify-end gap-2">
                    <Button variant="outline" onClick={Onclose} disabled={isDeleting}>No</Button>
                    <Button
                        variant="destructive"
                        disabled={isDeleting}
                        onClick={() => {
                            deleteUser(card?.id, { onSuccess: Onclose })
                        }}
                    >
                        {isDeleting ? "Deleting..." : "Yes"}
                    </Button>
                </div>
            </dialog>
        </>
    );
}

export default Delete;
