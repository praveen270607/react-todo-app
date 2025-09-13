import React, { useState, useEffect } from 'react';
import './App.css';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

function App() {
  const [todos, setTodos] = useState([]);

  // Load todos from localStorage on component mount
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    } else {
      // Load from JSON file as fallback
      fetch('/todos.json')
        .then(response => response.json())
        .then(data => {
          setTodos(data);
          localStorage.setItem('todos', JSON.stringify(data));
        })
        .catch(error => console.error('Error loading todos:', error));
    }
  }, []);

  // Save todos to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text.trim(),
      completed: false
    };
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const editTodo = (id, newText) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: newText.trim() } : todo
    ));
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <h1>Todo App</h1>
          <p>Stay organized and productive</p>
        </header>
        
        <TodoForm onAddTodo={addTodo} />
        
        <TodoList
          todos={todos}
          onToggleTodo={toggleTodo}
          onDeleteTodo={deleteTodo}
          onEditTodo={editTodo}
        />
        
        {todos.some(todo => todo.completed) && (
          <div className="actions">
            <button 
              className="clear-completed"
              onClick={clearCompleted}
            >
              Clear Completed
            </button>
          </div>
        )}
        
        <div className="stats">
          <span>{todos.filter(todo => !todo.completed).length} items left</span>
        </div>
      </div>
    </div>
  );
}

export default App;