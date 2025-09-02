import { useState } from "react"

export default function LudoBoard() {

    let [moves, setMoves] = useState({ green: 0, yellow: 0, blue: 0, "red": 0 });
    let [arr, setArr] = useState(["No Moves"]);

    let updateYellow = () => {
        // setMoves((prevMoves) => {
        //     return { ...prevMoves, yellow: prevMoves.yellow + 1 }
        // }) // ...moves use for creating shallow copy (spreding) and update the object 

        
        setArr((prevArr)=>{
            return [...prevArr," Yellow Moves "]
        });
        console.log(arr);
    }

    let updateGreen = () => {
        setMoves((prevMoves) => {
            return { ...prevMoves, green: prevMoves.green + 1 }
        })
    }

    let updateRed = () => {
        setMoves((prevMoves) => {
            return { ...prevMoves, red: prevMoves.red + 1 }
        })
    }

    let updateBlue = () => {
        setMoves((prevMoves) => {
            return { ...prevMoves, blue: prevMoves.blue + 1 }
        })
    }


    return (
        <>
            <h2>THE GAMES IS BIGINS</h2>
            <p>{arr}</p>
            <p style={{ color: "yellow" }}> Yellow = {moves.yellow} </p>
            <button style={{ backgroundColor: "yellow", color: "black" }} onClick={updateYellow}>+1</button>

            <p style={{ color: "green" }} > Green = {moves.green} </p>
            <button style={{ backgroundColor: "green" }} onClick={updateGreen}>+1</button>

            <p style={{ color: "red" }}> Red = {moves.red} </p>
            <button style={{ backgroundColor: "red" }} onClick={updateRed}>+1</button>

            <p style={{ color: "blue" }}> Blue = {moves.blue} </p>
            <button style={{ backgroundColor: "blue" }} onClick={updateBlue}>+1</button>
        </>
    )
}