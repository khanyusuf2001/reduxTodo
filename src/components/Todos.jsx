import React, { useState } from 'react'
import {useSelector,useDispatch} from 'react-redux'
import { removeTodo, updateTodo, toggleTodo } from '../features/todo/todoSlice'

function Todos() {
  const todos = useSelector(state => state.todos);
  const dispatch = useDispatch();
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');

  const handleEdit = (id, text) => {
    setEditId(id);
    setEditText(text);
  };

  const handleSave = () => {
    dispatch(updateTodo({ id: editId, text: editText }));
    setEditId(null);
    setEditText('');
  };

  const handleCancel = () => {
    setEditId(null);
    setEditText('');
  };

  return (
    <>
        <div className="text-emerald-200 text-2xl font-semibold mt-8 animate-fade-in">Todos</div>
    <ul className="list-none">
        {todos.map((todo) => (
          <li
            className={`mt-4 flex justify-between items-center bg-emerald-900 px-6 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 ease-in-out transform hover:scale-105 animate-slide-in ${todo.isCompleted ? 'opacity-75' : ''}`}
            key={todo.id}
          >
            <div className="flex items-center flex-1 pl-2">
              <input
                type="checkbox"
                checked={todo.isCompleted}
                onChange={() => dispatch(toggleTodo(todo.id))}
                className="mr-4 w-5 h-5 text-emerald-500 bg-emerald-800 border-emerald-700 rounded focus:ring-emerald-500"
              />
              {editId === todo.id ? (
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="bg-emerald-800 text-emerald-100 px-3 py-2 rounded border border-emerald-600 flex-1 ml-2"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSave();
                    if (e.key === 'Escape') handleCancel();
                  }}
                />
              ) : (
                <div className={`text-emerald-100 text-xl flex-1 ml-2 ${todo.isCompleted ? 'line-through text-emerald-400' : ''}`}>{todo.text}</div>
              )}
            </div>
            <div className="flex space-x-2 ml-4">
              {editId === todo.id ? (
                <>
                  <button
                    onClick={handleSave}
                    className="text-white bg-emerald-600 border-0 py-1 px-3 focus:outline-none hover:bg-emerald-500 rounded text-sm transition-all duration-300 ease-in-out"
                  >
                    Save
                  </button>
                  <button
                    onClick={handleCancel}
                    className="text-white bg-gray-600 border-0 py-1 px-3 focus:outline-none hover:bg-gray-500 rounded text-sm transition-all duration-300 ease-in-out"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  onClick={() => handleEdit(todo.id, todo.text)}
                  className="text-white bg-blue-600 border-0 py-1 px-3 focus:outline-none hover:bg-blue-500 rounded text-sm transition-all duration-300 ease-in-out"
                >
                  Edit
                </button>
              )}
              <button
               onClick={() => dispatch(removeTodo(todo.id))}
                className="text-white bg-red-600 border-0 py-2 px-5 focus:outline-none hover:bg-red-500 rounded text-lg transition-all duration-300 ease-in-out transform hover:scale-110 ml-4"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-6 h-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                  />
                </svg>
              </button>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}

export default Todos