import React, { useReducer, useState } from 'react';
import './App.css';

const initialState = [];

function todoReducer(state, action) {
  switch (action.type) {
    case 'ADD_TODO':
      return [{ ...action.payload }, ...state];
    case 'TOGGLE_COMPLETE':
      return state.map(todo =>
        todo.id === action.id ? { ...todo, completed: !todo.completed } : todo
      );
    case 'DELETE_TODO':
      return state.filter(todo => todo.id !== action.id);
    case 'START_EDIT':
      return state.map(todo =>
        todo.id === action.id ? { ...todo, isEditing: true, editText: todo.title } : todo
      );
    case 'UPDATE_EDIT_TEXT':
      return state.map(todo =>
        todo.id === action.id ? { ...todo, editText: action.text } : todo
      );
    case 'SAVE_EDIT':
      return state.map(todo =>
        todo.id === action.id
          ? { ...todo, title: todo.editText, isEditing: false, editText: '' }
          : todo
      );
    default:
      return state;
  }
}

export default function App() {
  const [todos, dispatch] = useReducer(todoReducer, initialState);
  const [newTodo, setNewTodo] = useState('');

  const handleAdd = () => {
    if (!newTodo.trim()) return;
    dispatch({
      type: 'ADD_TODO',
      payload: {
        id: Date.now(),
        title: newTodo,
        completed: false,
      },
    });
    setNewTodo('');
  };

  return (
    <div className="app-container">
      <h1>Todo List</h1>
      <div className="input-row">
        <input
          type="text"
          value={newTodo}
          onChange={e => setNewTodo(e.target.value)}
          placeholder="Add a new todo"
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      <ul className="todo-list">
        {todos.map(todo => (
          <li key={todo.id} className="todo-item">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => dispatch({ type: 'TOGGLE_COMPLETE', id: todo.id })}
            />

            {todo.isEditing ? (
              <>
                <input
                  className="edit-input"
                  type="text"
                  value={todo.editText}
                  onChange={e =>
                    dispatch({ type: 'UPDATE_EDIT_TEXT', id: todo.id, text: e.target.value })
                  }
                />
                <button className="save-button" onClick={() => dispatch({ type: 'SAVE_EDIT', id: todo.id })}>
                  Save
                </button>
              </>
            ) : (
              <>
                <span className={`todo-title ${todo.completed ? 'completed' : ''}`}>
                  {todo.title}
                </span>
                <button onClick={() => dispatch({ type: 'START_EDIT', id: todo.id })}>Edit</button>
                <button
                  onClick={() => dispatch({ type: 'DELETE_TODO', id: todo.id })}
                  disabled={!todo.completed}
                >
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}