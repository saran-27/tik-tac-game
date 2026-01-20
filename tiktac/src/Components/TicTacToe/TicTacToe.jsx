import React, { useState } from 'react'
import './TicTacToe.css'
import cross_icon from '../Assets/cross.png'
import circle_icon from '../Assets/circle.png'

function TicTacToe() {
  const [data, setData] = useState(Array(9).fill(""))
  const [count, setCount] = useState(0)
  const [lock, setLock] = useState(false)
  const [winner, setWinner] = useState(null)

  const toggle = (index) => {
    if (lock || data[index] !== "") return

    const newData = [...data]
    newData[index] = count % 2 === 0 ? "x" : "o"

    setData(newData)
    setCount(prev => prev + 1)
    checkWin(newData)
  }

  const checkWin = (board) => {
    const winPatterns = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6]
    ]

    for (let [a, b, c] of winPatterns) {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        setWinner(board[a])
        setLock(true)
        return
      }
    }
  }

  const resetGame = () => {
    setData(Array(9).fill(""))
    setCount(0)
    setLock(false)
    setWinner(null)
  }

  return (
    <div className='container'>
      <h2 className='title'>
        {winner ? (
          <>
            Congratulations!
            <img
              src={winner === "x" ? cross_icon : circle_icon}
              alt="winner"
            />
          </>
        ) : (
          <>Tic-Tac-Toe Game In <span>React</span></>
        )}
      </h2>

      <div className="board row mt-4">
        {data.map((value, index) => (
          <div
            key={index}
            className="boxes col-4 col-md-4 p-0"
            onClick={() => toggle(index)}
          >
            {value === "x" && <img src={cross_icon} alt="x" />}
            {value === "o" && <img src={circle_icon} alt="o" />}
          </div>
        ))}
      </div>

      <button onClick={resetGame}>Reset Game</button>
    </div>
  )
}

export default TicTacToe
