import { React, useState, useEffect } from 'react';
import { TodoProvider, useTodo } from '../context/TodoContext';
import TodoForm from './TodoForm';
import TodoItem from './TodoItem';

function Todo() {
    const [todos, setTodos] = useState([]);

    const addTodo = (todo) => {
        setTodos((prev) => [{id: Date.now(), ...todo}, ...prev]);
    }

    const updateTodo = (id, todo) => {
        setTodos((prev) => prev.map((prevtodo) => (prevtodo.id === id ? todo : prevtodo)));
    };

    const deleteTodo = (id) => {
        setTodos((prev) => prev.filter((prevtodo) => prevtodo.id !== id));
    }

    const toggleTodo = (id) => {
        setTodos((prev) => prev.map((prevtodo) => prevtodo.id === id ? {...prevtodo, completed: !prevtodo.completed} : prevtodo));
    }

    useEffect(() => {
        const todosFromLocalStorage = JSON.parse(localStorage.getItem('todo-key'));
        if (todosFromLocalStorage && todosFromLocalStorage.length > 0) {
            setTodos(todosFromLocalStorage);
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('todo-key',JSON.stringify(todos))
    }, [todos]);
    
    return (
        <TodoProvider value={{ todos, addTodo, updateTodo, deleteTodo, toggleTodo }}>
            <div className="bg-[#172842] min-h-screen py-8">
                <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
                    <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
                    <div className="mb-4">
                        {/* Todo form goes here */}
                        <TodoForm />
                    </div>
                    <div className="flex flex-wrap gap-y-3">
                        {/*Loop and Add TodoItem here */}
                        {todos.map((todo) => (
                            <div key={todo.id} className='w-full'>
                                <TodoItem todoObj={todo} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </TodoProvider>
    )
}

export default Todo