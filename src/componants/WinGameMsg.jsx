import React from 'react'

const WinGameMsg = ({moves}) => {
  return (
    <div className="win-message">
        <h1>Congratulations.. You won the match in {moves} moves.</h1>
    </div>
  )
}

export default WinGameMsg