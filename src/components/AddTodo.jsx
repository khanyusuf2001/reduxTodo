import React, { useState } from 'react'
import {useDispatch} from 'react-redux'
import {addTodo} from '../features/todo/todoSlice'

function AddTodo() {
  const [input, setInput] = useState('')
  const dispatch  = useDispatch();

  const addTodoHandler = (e) => {
    e.preventDefault();
    dispatch(addTodo(input));
    setInput('');
  }
  return (
    <form onSubmit={addTodoHandler} className="space-x-3 mt-12 animate-fade-in">
      <input
        type="text"
        className="bg-emerald-900 rounded border border-emerald-700 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-800 text-lg outline-none text-emerald-100 py-3 px-5 leading-8 transition-all duration-300 ease-in-out placeholder-emerald-300"
        placeholder="Enter a Todo..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button
        type="submit"
        className="text-white bg-emerald-600 border-0 py-3 px-8 focus:outline-none hover:bg-emerald-500 rounded text-xl transition-all duration-300 ease-in-out transform hover:scale-105"
      >
        Add Todo
      </button>
    </form>
  )
}

export default AddTodo