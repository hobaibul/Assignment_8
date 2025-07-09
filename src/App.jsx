
import { Outlet } from 'react-router'
import './App.css'

function App() {


  return (
    <>
      
      <h1 className="text-3xl font-bold underline">Navber Section</h1><br />
       <Outlet></Outlet>
       <h1 className="text-3xl font-bold underline">Footer Section</h1>
      
    </>
  )
}

export default App
