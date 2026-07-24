import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
// import './App.css'

function App() {
  return (
    <div className="bg-gray-400 place-content-center h-screen w-full flex flex-col items-center justify-center">
      <h1 className="text-4xl text-blue-500 font-semibold ">
        Test
      </h1>
      <div className="max-w-sm bg-amber-50 rounded-lg shadow-lg p-7 flex">
        <img className="size-12 shrink-0" src={heroImg} alt="Hero" />
        <div className='float-right ml-4'>
          <h1 className="text-lg font-medium">ChitChat</h1>
          <p>You have a new message!</p>
        </div>
      </div>
    </div>
  )
}

export default App
