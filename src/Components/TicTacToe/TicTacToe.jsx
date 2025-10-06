import './TicTacToe.css'
import circle_icon from '../../assets/circle.png'
import cross_icon from '../../assets/cross.png'
import { useState, useRef } from 'react';

const TicTacToe = () => {
  const [data, setData] = useState(["","","","","","","","",""]);
  const [count, setCount] = useState(0);
  const [lock, setLock] = useState(false);
  const titleRef = useRef(null);

  const toggle = (num) => {
    if (lock || data[num] !== "") return; // block moves if game ended or box filled

    let newData = [...data];
    newData[num] = count % 2 === 0 ? "x" : "o";

    setData(newData);
    setCount(prev => prev + 1);

    checkWin(newData);
  };

  const checkWin = (board) => {
    const wins = [
      [0,1,2],[3,4,5],[6,7,8], // rows
      [0,3,6],[1,4,7],[2,5,8], // cols
      [0,4,8],[2,4,6]          // diagonals
    ];

    for (let [a,b,c] of wins) {
      if (board[a] && board[a] === board[b] && board[b] === board[c]) {
        won(board[a]);
        return;
      }
    }

    // Draw condition
    if (board.every(cell => cell !== "")) {
      titleRef.current.innerHTML = "It's a Draw!";
      setLock(true);
    }
  };

  const won = (winner) => {
    setLock(true);
    if (winner === "x") {
      titleRef.current.innerHTML = `Congratulations: <img src=${cross_icon} /> Wins`;
    } else {
      titleRef.current.innerHTML = `Congratulations: <img src=${circle_icon} /> Wins`;
    }
  };

  const reset = () => {
    setData(["","","","","","","","",""]);
    setCount(0);
    setLock(false);
    titleRef.current.innerHTML = `Tic Tac Toe Game In <span> React</span>`;
  };

  return (
    <div className='container'>
      <h1 className="title" ref={titleRef}>Tic Tac Toe Game In <span> React</span></h1>
      <div className="board">
        <div className="row1">
          <div className="boxes" onClick={() => toggle(0)}>
            {data[0] === "x" && <img src={cross_icon} alt="X" />}
            {data[0] === "o" && <img src={circle_icon} alt="O" />}
          </div>
          <div className="boxes" onClick={() => toggle(1)}>
            {data[1] === "x" && <img src={cross_icon} alt="X" />}
            {data[1] === "o" && <img src={circle_icon} alt="O" />}
          </div>
          <div className="boxes" onClick={() => toggle(2)}>
            {data[2] === "x" && <img src={cross_icon} alt="X" />}
            {data[2] === "o" && <img src={circle_icon} alt="O" />}
          </div>
        </div>

        <div className="row2">
          <div className="boxes" onClick={() => toggle(3)}>
            {data[3] === "x" && <img src={cross_icon} alt="X" />}
            {data[3] === "o" && <img src={circle_icon} alt="O" />}
          </div>
          <div className="boxes" onClick={() => toggle(4)}>
            {data[4] === "x" && <img src={cross_icon} alt="X" />}
            {data[4] === "o" && <img src={circle_icon} alt="O" />}
          </div>
          <div className="boxes" onClick={() => toggle(5)}>
            {data[5] === "x" && <img src={cross_icon} alt="X" />}
            {data[5] === "o" && <img src={circle_icon} alt="O" />}
          </div>
        </div>

        <div className="row3">
          <div className="boxes" onClick={() => toggle(6)}>
            {data[6] === "x" && <img src={cross_icon} alt="X" />}
            {data[6] === "o" && <img src={circle_icon} alt="O" />}
          </div>
          <div className="boxes" onClick={() => toggle(7)}>
            {data[7] === "x" && <img src={cross_icon} alt="X" />}
            {data[7] === "o" && <img src={circle_icon} alt="O" />}
          </div>
          <div className="boxes" onClick={() => toggle(8)}>
            {data[8] === "x" && <img src={cross_icon} alt="X" />}
            {data[8] === "o" && <img src={circle_icon} alt="O" />}
          </div>
        </div>
      </div>
      <button className="reset" onClick={reset}>Reset</button>
    </div>
  );
};

export default TicTacToe;
