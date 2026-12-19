import { useState } from "react"

const LudoBox = () => {

    const [moves, setMoves] = useState({
        blue: 0,
        yellow: 0,
        green: 0,
        red: 0,
    })

    const updateMoves = (color) => {
        setMoves((prevMoves) => ({
            ...prevMoves,
            [color]: prevMoves[color] + 1
        }))
    }

    return (
        <div className="bg-gray-500 w-52 h-85 p-5 rounded-lg flex flex-col justify-center items-center text-white">
            <p className="text-lg font-semibold">Game Begins</p>
            &nbsp;

            <div className="flex flex-col items-center gap-1.5">

                <p>Blue Moves : {moves.blue}</p>
                <button
                    onClick={() => updateMoves("blue")}
                    className="bg-blue-500 px-3 py-1 rounded"
                >
                    +1
                </button>

                <p>Yellow Moves : {moves.yellow}</p>
                <button
                    onClick={() => updateMoves("yellow")}
                    className="bg-yellow-500 px-3 py-1 rounded"
                >
                    +1
                </button>

                <p>Green Moves : {moves.green}</p>
                <button
                    onClick={() => updateMoves("green")}
                    className="bg-green-500 px-3 py-1 rounded"
                >
                    +1
                </button>

                <p>Red Moves : {moves.red}</p>
                <button
                    onClick={() => updateMoves("red")}
                    className="bg-red-500 px-3 py-1 rounded"
                >
                    +1
                </button>

            </div>
        </div>
    )
}

export default LudoBox