import { useCardById } from '../API/Users'
import { Button } from '@/Components/ui/button'


export default function View({ Onclose, card }: any) {
  const { data, isPending, error } = useCardById(card.id)

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/50" aria-hidden="true" />
      <dialog
        open
        aria-labelledby="view-card-title"
        className="fixed inset-0 z-50 m-auto max-h-[85vh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-xl border border-border bg-card p-6 text-card-foreground shadow-xl"
      >
        <div className="mb-5 space-y-1">
          <h2 id="view-card-title" className="text-lg font-semibold tracking-tight">
            Card details
          </h2>
        </div>

        {isPending ? (
          <p className="text-sm text-muted-foreground">Loading card...</p>
        ) : error ? (
          <p className="text-sm text-destructive">Could not load card: {error.message}</p>
        ) : data ? (
          <div className="space-y-4">
            <div className="space-y-1">
              <h3 className="font-medium">{data.name}</h3>
              <p className="whitespace-pre-wrap text-sm text-muted-foreground">
                {data.description || "No description"}
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="text-muted-foreground">Status</dt>
                <dd>{data.isCompleted ? "Active" : "Inactive"}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Priority</dt>
                <dd>{data.priority || "—"}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Due date</dt>
                <dd>{data.dueDate || "—"}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Owner</dt>
                <dd>{data.owner?.name || "—"}</dd>
              </div>
            </dl>

            {data.images?.length > 0 && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {data.images.map((image: { id: number; url: string }) => (
                  <img
                    key={image.id}
                    src={image.url}
                    alt={data.name}
                    className="aspect-square w-full rounded-md border border-border object-cover"
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">Card not found.</p>
        )}

        <div className="mt-6 flex justify-end">
          <Button type="button" variant="outline" onClick={Onclose}>Close</Button>
        </div>
      </dialog>
    </>
  )
}
