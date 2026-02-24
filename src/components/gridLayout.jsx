import { useEffect, useState } from "react"
import "./gridLayout.css"

function GridLayout({setCounter}){
    
    const [clicked, setClicked] = useState([]);
     
    function handleClick(row, col){        
        setCounter((prev)=>prev + 1);
        setClicked((prev=>[...prev, `${row}-${col}`]));
    }

    function createGrid(){
        
        const gridElements = []

        for(let row = 0; row < 10; row++){
            for(let col = 0; col<10; col++){
                
                if(clicked.includes(`${row}-${col}`)){
                    gridElements.push(<div className="revealed-grid-element"></div>)
                }else{
                    gridElements.push(<div onClick={()=>handleClick(row, col)} className="grid-element"></div>)
                }
            }
        }

        return gridElements;

    }

    useEffect(()=>{
        const randomCol = Math.floor(Math.random() * 10);
        const randomRow = Math.floor(Math.random() * 10);
    }, [])

    return(
        <section className="grid">
            {createGrid()}
        </section>
    )


}

export default GridLayout;