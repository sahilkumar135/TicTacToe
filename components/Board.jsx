import React ,{useState} from "react";
import Cell from "./Cell";
import '../src/App.css'

const Board = () => {

    const [count,setCount] = useState(0);

    const [board , setBoard] = useState(Array(9).fill(null));

    const [winner , setWinner] = useState(null);

    const checkWinner = (board) =>{
        const lines =[
            [0,1,2],
            [3,4,5],
            [6,7,8],
            [0,3,6],
            [1,4,7],
            [2,5,8],
            [0,4,8],
            [2,4,6],
        ];

        for(let i = 0 ; i< lines.length;i++){
            const[a,b,c] = lines[i];
            if(board[a] && board[a]==board[b] && board[a]==board[c])
                return board[a];
        }
        return null;
    };

    const handleClick = (index) =>{

        if(board[index] || winner)                 //Checks if anyone has won or cell value is not null (either X or O) , if anyone is present this prevents click on this particular cell.
            return;

        const newBoard = [...board];
        newBoard[index] = count%2 == 0 ? "O" : "X";

        setBoard(newBoard);
        setCount(count+1) ;
        console.log("Clicked on index " , index);

        const gameWinner = checkWinner(newBoard);
        if(gameWinner)
            setWinner(gameWinner);
        else if(newBoard.every(Cell => Cell!=null))
            setWinner('draw')
    }

    const renderSatus = () => {
        if(winner=='draw')
            return 'It is a draw!'
        else if(winner)
            return `Winner : ${winner}`;
        else
            return `Next Player : ${count%2==0 ? 'O' : 'X'}`;
    };

    const handleReset = ()=> {
        setBoard(Array(9).fill(null));
        setCount(0);
        setWinner(null);
    }

    return(
        <div className="board-container">
            <div className="board-row">
                <Cell onClick = {() => handleClick(0)} value={board[0]}/>
                <Cell onClick = {() => handleClick(1)} value={board[1]}/>
                <Cell onClick = {() => handleClick(2)} value={board[2]}/>
            </div>
            <div className="board-row">
                <Cell onClick = {() => handleClick(3)} value={board[3]}/>
                <Cell onClick = {() => handleClick(4)} value={board[4]}/>
                <Cell onClick = {() => handleClick(5)} value={board[5]}/>
            </div>
            <div className="board-row">
                <Cell onClick = {() => handleClick(6)} value={board[6]}/>
                <Cell onClick = {() => handleClick(7)} value={board[7]}/>
                <Cell onClick = {() => handleClick(8)} value={board[8]}/>
            </div>

            <div className="status">{renderSatus()}</div>
            <button className="button" onClick={handleReset}>Reset</button>
        </div>
    )
}

export default Board;