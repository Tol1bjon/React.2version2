import React, { useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router';
import { useGetTodoFulInfiniteQuery } from '../Store/Users';
import Delete from '../Components/Delete';
import Add from '../Components/Add';
import Edit from '../Components/Edit';

const Home = () => {
    const {data, fetchNextPage, hasNextPage, isFetchingNextPage} = useGetTodoFulInfiniteQuery(null)
    const todos = data?.pages.flatMap((page) => page.data) ?? []
    const [deleteOpen, setDeleteOpen] = useState(null)
    const [addOpen, setAddOpen] = useState(false)
    const [editOpen, seEditOpen] = useState(null)

    const loadMoreRef = useRef(null)

    useEffect(() => {
        const el = loadMoreRef.current
        if (!el || !hasNextPage || isFetchingNextPage) return

        const observer = new IntersectionObserver(([entry]) => {
            if(entry.isIntersecting){
                fetchNextPage()
            }
        })
        observer.observe(el)
        return () => observer.disconnect()
    }, [hasNextPage, isFetchingNextPage, fetchNextPage])

    return (
        <div>
            <NavLink to={'/about'}>ABOUT</NavLink>
            <Delete user={deleteOpen} Onclose={() => setDeleteOpen(null)}/>
            <Add open={addOpen} Onclose={() => setAddOpen(false)}/>
            <Edit card={editOpen} Onclose={() => seEditOpen(null)}/>

            <div>
                <button onClick={() => setAddOpen(true)}>ADD USER</button>
                {todos.map((user) => (
                    <div key={user.id}>
                        <h1>{user.name}</h1>
                        <button onClick={() => setDeleteOpen(user)}>DELETE</button>
                        <button onClick={() => seEditOpen(user)}>EDIT</button>
                        <br /><br />
                    </div>
                ))}

                {/* {hasNextPage && (
                    <button disabled={isFetchingNextPage} onClick={() => fetchNextPage()}>{isFetchingNextPage ? "Загрузка..." : "Загрузить ещё"}</button>
                )} */}

                {hasNextPage && (
                    <div ref={loadMoreRef} style={{ height: 20 }}>
                        {isFetchingNextPage && <p>Загрузка...</p>}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Home;
