import { createSlice, nanoid } from "@reduxjs/toolkit"; 

const initialState = {
    todos: []
}

export const todoSlide = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        addTodo: (state, action) => {
            const newTodo ={
                id: nanoid(),
                text: action.payload,
                isCompleted: false,
            }
            state.todos.push(newTodo);
        },
        removeTodo: (state, action) => {
            state.todos = state.todos.filter((todo) => todo.id !== action.payload)
        },
        updateTodo: (state, action) => {
            const {id, text} = action.payload;
            const existingTodo = state.todos.find((todo) => todo.id === id);
            if(existingTodo){
                existingTodo.text = text;

            }
        },

        toggleTodo: (state, action) => {
            const existingTodo = state.todos.find((todo) => todo.id === action.payload);
            if(existingTodo){
                existingTodo.isCompleted = !existingTodo.isCompleted;
            }
        }
       

    }
})

export const {addTodo, removeTodo, updateTodo, toggleTodo} = 
todoSlide.actions;

export default todoSlide.reducer;