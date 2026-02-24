import { useState } from 'react'
import './App.css'
import GridLayout from './components/gridLayout'

function App() {
  
  const [counter, setCounter] = useState(0);
  const [found, setFound] = useState(false);

  return (
    <>
      <GridLayout setCounter={setCounter} setFound={setFound}/>
      <section>
          Clicks : {counter}
      </section>
    </>
  )
}

export default App
