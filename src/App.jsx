import { useState } from "react";
import "./App.css";
import GridLayout from "./components/gridLayout";

function App() {
  const [counter, setCounter] = useState(0);
  const [found, setFound] = useState(false);

  return (
    <>
      <main className="main-page">
        <header className="game-header">
            <h1>
              Welcome ! to the game. Find the :  <span className="secret-color-header-text">Secret Color</span>
            </h1>
            <div className="game-color">

            </div>
        </header>       
        {!found && <GridLayout setCounter={setCounter} setFound={setFound} />}
        {found && <div className="Game-finished">You successfully found the color!</div>}
        <section >
          <div className="counter-section">Clicks : {counter}</div>
        </section>
      </main>
    </>
  );
}

export default App;
