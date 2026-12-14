import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router';
import Layout from './Layout/Layout';
import ZustandSync from './Pages/Zustand-Sync';
import ZustandAsync from './Pages/Zustand-Async';
import JotaiSync from './Pages/Jotai-Sync';
import JotaiAsync from './Pages/Jotai-Async';
import ReduxSynck from './Pages/Redux-Synck';
import ReduxAsync from './Pages/Redux-Async';

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout/>,
      children: [
        {
          index: true,
          element: <ZustandSync/>
        },
        {
          path: '/Zustand-Async',
          element: <ZustandAsync/>
        },
        {
          path: '/Jotai-Sync',
          element: <JotaiSync/>
        },
        {
          path: '/Jotai-Async',
          element: <JotaiAsync/>
        },
        {
          path: '/Redux-Sync',
          element: <ReduxSynck/>
        },
        {
          path: '/Redux-Async',
          element: <ReduxAsync/>
        }
      ]
    }
  ])

  return <RouterProvider router={router}/>
}

export default App;
