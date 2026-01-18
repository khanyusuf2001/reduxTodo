import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AddTodo from './components/AddTodo'
import Todos from './components/Todos'

function App() {

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 to-emerald-900 flex flex-col items-center justify-start py-10 px-4">
      <h1 className="text-5xl font-bold text-emerald-200 mb-8 animate-fade-in">Todo with Redux</h1>
      <AddTodo/>
      <Todos/>
    </div>
  )
}

export default App
