import React, { useEffect, useState } from 'react'
import GameHeader from './componants/GameHeader'
import Card from './componants/Card'
import WinGameMsg from './componants/WinGameMsg';
import { useGameLogic } from './hooks/useGameLogic';
const cardValues = [
  "➡️", "⬅️", "⬆️", "⬇️",
  "↗️", "↘️", "↙️", "↖️",
  "➡️", "⬅️", "⬆️", "⬇️",
  "↗️", "↘️", "↙️", "↖️",
]
const App = () => {
  const { score, moves, initializeGame, isWinner, HandleOnClick, cards } = useGameLogic(cardValues);
  return (
    <div className="app">
      <GameHeader score={score} moves={moves} onReset={initializeGame}></GameHeader>

      {isWinner && <WinGameMsg moves={moves} />}

      <div className="cards-grid">
        {cards.map((card) => (
          <Card card={card} onClick={HandleOnClick} />
        ))}
      </div>
    </div>

  )
}

export default App