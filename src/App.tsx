import React, { useState } from "react";
import { useUsers } from "./API/Users";

const App = () => {
  const { data, isPending, error } = useUsers()
  const [dialogOpen, setDialogOpen] = useState(null)

  if (isPending) return 'Loading...'
  if (error) return 'An error has occurred: ' + error.message

  return (
    <div>
      {data?.map((card: any) => (
        <div key={card.id}>
          <h1>{card.name}</h1>
          <button onClick={() => setDialogOpen(card)}>Delete</button>
          <br /><br />
        </div>
      ))}
    </div>
  );
};

export default App;
