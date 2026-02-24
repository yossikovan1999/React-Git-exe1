import { useState } from "react";
import "./App.css";
import GridLayout from "./components/gridLayout";

function App() {
  const [counter, setCounter] = useState(0);
  const [found, setFound] = useState(false);

  return (
    <>
      <main>
        <header>
            <h1>
              Fnd the <span>Secret Color!</span>
            </h1>
       
        </header>
        <GridLayout setCounter={setCounter} setFound={setFound} />
        <section>Clicks : {counter}</section>
      </main>
    </>
  );
}

export default App;
