import { useState } from 'react'
import './App.css'
import GridLayout from './components/gridLayout'

function App() {
  
  const [counter, setCounter] = useState(0);
  

  return (
    <>
      <GridLayout setCounter={setCounter}/>
      <section>
          Clicks : {counter}
      </section>
    </>
  )
}

export default App
