import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Todo from './components/Todo.jsx'
import {Provider} from 'react-redux'
import AddTodo from './redux-toolkit/addTodo.jsx'
import ListTodo from './redux-toolkit/ListTodo.jsx'
import { store } from './redux-toolkit/store.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <Todo /> */}
    <Provider store={store}>
      <AddTodo />
      <ListTodo />
    </Provider>
  </StrictMode>,
)
