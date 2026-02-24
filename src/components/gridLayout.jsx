import "./gridLayout.css"

function GridLayout(){

    function createGrid(){
        
        const gridElements = []

        for(let i = 0; i < 10; i++){
            for(let j = 0; j<10; j++){
                gridElements.push(<div className="grid-element"></div>)
            }
        }

        return gridElements
    }

    return(
        <section className="grid">
            {createGrid()}
        </section>
    )


}

export default GridLayout;