import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {RouterProvider,createBrowserRouter} from "react-router-dom";
import Header from './components/header.jsx';
import Suggestion from './components/suggestion.jsx';
import Login from './components/login.jsx';
import { useContext } from 'react';
import Exercise from './components/exercises.jsx';
import { Provides } from './store/context.jsx';
import Application from './components/application.jsx';



const router=createBrowserRouter([
  
  
  {
    path:"/",
    element:<App />,
    children:[
      {
        index:true,
        element:(
          <>
          <Header/>
          <Exercise/>
          <Application/>
          

          

          </>
        )
      },
      {
        path:"/suggestion",
        element:<Suggestion/>
      }
    ]
  }

])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provides>
    <RouterProvider router={router}></RouterProvider>
    </Provides>
    
  </StrictMode>,
)
