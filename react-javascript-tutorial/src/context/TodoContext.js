import React, { useContext } from 'react';

const TodoContext = React.createContext({
    todos: [
        {
            id: 1,
            todo: 'Todo Message',
            completed: false,
        }
    ],
    addTodo: (todo) => {},
    updateTodo: (id, todo) => {},
    deleteTodo: (id) => {},
    toggleTodo: (id) => {},
});

export const useTodo = () => {
    return useContext(TodoContext)
};

export const TodoProvider = TodoContext.Provider;