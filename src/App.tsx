import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router';
import Home from './Pages/Home';
import About from './Pages/About';

const App = () => {
  const rouetr = createBrowserRouter([
    {
      path: '/',
      element: <Home/>
    },
    {
      path: '/about',
      element: <About/>
    }
  ])

  return <RouterProvider router={rouetr}/>
}

export default App;
