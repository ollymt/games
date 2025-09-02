import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import MemoryGame from './games/Memory/Memory'
import ChessGame from './games/Checkers/Checkers'

function App() {

  return (
    <>
      <ChessGame />
    </>
  )
}

export default App
