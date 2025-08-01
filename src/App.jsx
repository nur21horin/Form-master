import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import SimpleForm from './components/SimpleForm/SimpleForm'
import StatefulForm from './components/StatefulForm/tatefulForm'
import RefForm from './components/RefForm/RefForm'
import HookForm from './hooks/HookForm'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h2>NUR</h2>
     {/* <StatefulForm/> */}
     <HookForm/>
    </>
  )
}

export default App
