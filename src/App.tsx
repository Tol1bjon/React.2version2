import { useEffect, useRef, useState } from "react";
import { Eye, Pencil, Plus, Trash2 } from "lucide-react";
import { useCards, useEditStatusCard } from "./API/Users";
import { Button } from "@/Components/ui/button";
import Delete from "./Components/Delete";
import Add from "./Components/Add";
import Edit from "./Components/Edit";
import View from "./Components/View";

const App = () => {
  const { data, isPending, error, fetchNextPage, hasNextPage, isFetchingNextPage } = useCards()
  const { mutate: editStatus } = useEditStatusCard()
  const [deleteOpen, setDeleteOpen] = useState(null)
  const [addOpen, setAddOpen] = useState(false)
  const [editOpen, setEditOpen] = useState(null)
  const [viewOpen, setViewOpen] = useState(null)

  const cards = data?.pages.flatMap((page) => page.data) ?? []
  const loaderRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const loader = loaderRef.current
    if (!loader || !hasNextPage || isFetchingNextPage) return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        void fetchNextPage()
      }
    })

    observer.observe(loader)
    return () => observer.disconnect()
  }, [fetchNextPage, hasNextPage, isFetchingNextPage])

  if (isPending) {
    return (
      <div className="min-h-screen bg-muted/30 flex items-center justify-center p-6">
        <p className="text-sm text-muted-foreground">Loading...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-muted/30 flex items-center justify-center p-6">
        <div className="rounded-xl border border-destructive/30 bg-card px-5 py-4 text-sm text-destructive shadow-xs">
          An error has occurred: {error.message}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-muted/30 text-foreground">
      <Delete card={deleteOpen} Onclose={() => setDeleteOpen(null)} />
      <Add open={addOpen} Onclose={() => setAddOpen(false)} />
      {editOpen && <Edit card={editOpen} Onclose={() => setEditOpen(null)} />}
      {viewOpen && <View card={viewOpen} Onclose={() => setViewOpen(null)} />}

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <header className="mb-8 flex items-center justify-between gap-4 border-b border-border pb-5">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-semibold tracking-tight">Cards</h1>
            <span className="inline-flex items-center rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
              {data?.pages[0]?.totalCount ?? cards.length}
            </span>
          </div>

          <Button onClick={() => setAddOpen(true)} className="gap-1.5">
            <Plus className="size-4" />
            ADD CARD
          </Button>
        </header>

        {cards.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-card p-10 text-center text-sm text-muted-foreground">
            No cards yet. Click &ldquo;ADD CARD&rdquo; to create one.
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((card: any) => (
              <div
                key={card.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-card p-5 text-card-foreground shadow-xs transition-colors hover:border-foreground/20"
              >
                <div className="space-y-1.5">
                  <h2 className="text-base font-semibold leading-snug tracking-tight">
                    {card.name}
                  </h2>
                  {card.description && (
                    <p className="line-clamp-2 text-sm text-muted-foreground">
                      {card.description}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-border pt-3">
                  <label className="inline-flex cursor-pointer items-center gap-2">
                    <input
                      checked={Boolean(card.isCompleted)}
                      onChange={() => editStatus(card.id)}
                      type="checkbox"
                      className={`size-4 rounded border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                        card.isCompleted ? "accent-emerald-600" : "accent-red-600"
                      }`}
                    />
                    <span
                      className={`text-xs font-medium ${
                        card.isCompleted
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-red-600 dark:text-red-400"
                      }`}
                    >
                      {card.isCompleted ? "Active" : "Inactive"}
                    </span>
                  </label>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setViewOpen(card)}
                      className="gap-1.5"
                    >
                      <Eye className="size-3.5" />
                      View
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setEditOpen(card)}
                      className="gap-1.5"
                    >
                      <Pencil className="size-3.5" />
                      Edit
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setDeleteOpen(card)}
                      aria-label="Delete card"
                      title="Delete card"
                      className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                    >
                      <Trash2 className="size-3.5" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
            </div>
            <div ref={loaderRef} className="py-4 text-center text-sm text-muted-foreground">
              {isFetchingNextPage ? "Loading more cards..." : null}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default App;