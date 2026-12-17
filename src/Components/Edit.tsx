import { useRef, useState } from 'react';
import { useAddImages, useDeleteImages, useEditCard, useUsers } from '../API/Users';
import { Button } from '@/Components/ui/button';

const inputClassName =
    "h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring";

const Edit = ({ card, Onclose }: any) => {
    const { data, isPending, error } = useUsers()
    const { mutate: editCard, isPending: isEditing } = useEditCard()
    const { mutate: addImages, isPending: isAddingImages } = useAddImages()
    const {
        mutate: deleteImage,
        isPending: isDeletingImage,
        error: deleteImageError
    } = useDeleteImages()
    const imageInputRef = useRef<HTMLInputElement>(null)
    const [images, setImages] = useState(card?.images ?? [])

    const handleAddImages = () => {
        const files = imageInputRef.current?.files
        if (!files?.length) return

        const formData = new FormData()
        Array.from(files).forEach((file) => formData.append('images', file))

        addImages({ id: card.id, formData }, {
            onSuccess: (updatedCard) => {
                setImages(updatedCard.images ?? [])
                if (imageInputRef.current) imageInputRef.current.value = ''
            }
        })
    }

    const handleEdit = (e: any) => {
        e.preventDefault()
        const update = {
            id: card?.id,
            name: e.target.name.value,
            description: e.target.description.value,
            userId: e.target.userId.value
        }
        editCard(update, { onSuccess: Onclose })
    }

    return (
        <>
            {card && <div className="fixed inset-0 z-40 bg-black/50" aria-hidden="true" />}
            <dialog
                open={Boolean(card)}
                className="fixed inset-0 z-50 m-auto max-h-[85vh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-xl border border-border bg-card p-6 text-card-foreground shadow-xl"
            >
                {isPending ? (
                    <p className="text-sm text-muted-foreground">Loading...</p>
                ) : error ? (
                    <p className="text-sm text-destructive">An error has occurred: {error.message}</p>
                ) : (
                    <>
                        <div className="mb-4 space-y-1">
                            <h2 className="text-lg font-semibold tracking-tight">
                                {isEditing ? "Saving card..." : "Edit card"}
                            </h2>
                            <p className="text-sm text-muted-foreground">Update the card information below.</p>
                        </div>

                        <form onSubmit={handleEdit} className="flex flex-col gap-4">
                            <div className="space-y-1.5">
                                <label className="text-xs font-medium text-muted-foreground">Name</label>
                                <input defaultValue={card?.name} type="text" placeholder='Name' name='name' className={inputClassName} />
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-medium text-muted-foreground">Description</label>
                                <input defaultValue={card?.description} type="text" placeholder='Description' name='description' className={inputClassName} />
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-medium text-muted-foreground">User</label>
                                <select defaultValue={card?.userId} name="userId" className={inputClassName}>
                                    {data?.map((user: any) => (
                                        <option key={user.id} value={user.id}>{user.name}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="space-y-2">
                                <h3 className="text-xs font-medium text-muted-foreground">Images</h3>
                                {images.length ? (
                                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                                        {images.map((image: { id: number; url: string }) => (
                                            <div key={image.id} className="space-y-2">
                                                <img
                                                    src={image.url}
                                                    alt={`Card image ${image.id}`}
                                                    className="aspect-square w-full rounded-md border border-border object-cover"
                                                />
                                                <Button
                                                    type="button"
                                                    variant="destructive"
                                                    size="sm"
                                                    aria-label={`Delete image ${image.id}`}
                                                    disabled={isDeletingImage}
                                                    onClick={() => deleteImage(image.id, {
                                                        onSuccess: () => {
                                                            setImages((currentImages: { id: number; url: string }[]) =>
                                                                currentImages.filter((currentImage) => currentImage.id !== image.id)
                                                            )
                                                        }
                                                    })}
                                                >
                                                    {isDeletingImage ? "Deleting..." : "Delete"}
                                                </Button>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-sm text-muted-foreground">No images</p>
                                )}
                                {deleteImageError && (
                                    <p className="text-sm text-destructive">
                                        Could not delete image: {deleteImageError.message}
                                    </p>
                                )}
                                <div className="flex flex-wrap items-center gap-2">
                                    <input
                                        ref={imageInputRef}
                                        type="file"
                                        accept="image/jpeg,image/png,image/webp,image/gif"
                                        multiple
                                        className="block min-w-0 flex-1 text-sm text-muted-foreground file:mr-3 file:rounded-md file:border-0 file:bg-secondary file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-secondary-foreground hover:file:bg-secondary/80"
                                    />
                                    <Button
                                        type="button"
                                        onClick={handleAddImages}
                                        disabled={isAddingImages}
                                    >
                                        {isAddingImages ? "Uploading..." : "Upload images"}
                                    </Button>
                                </div>
                            </div>

                            <div className="mt-2 flex items-center justify-end gap-2">
                                <Button type='button' variant="outline" onClick={Onclose} disabled={isEditing}>Cancel</Button>
                                <Button type='submit' disabled={isEditing}>{isEditing ? "Saving..." : "Save"}</Button>
                            </div>
                        </form>
                    </>
                )}
            </dialog>
        </>
    );
}

export default Edit;
