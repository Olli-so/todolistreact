import { useState } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [todo, setTodo] = useState({description: '', date: '', status: ''})
  
  const inputChanged = (event) => {
    setTodo({...todo, [event.target.name]: event.target.value})
  }

  const addTodo = () => {
    setTodos([...todos, todo])
    setTodo({description: '', date: '', status: ''})
  }

  return (
    <>
      <h3>Todolist</h3>
      <input 
        name='description' 
        placeholder='Description' 
        value={todo.description}
        onChange={inputChanged}/>
      <input 
        name='date' 
        placeholder='Date' 
        value={todo.date}
        onChange={inputChanged}/>
      <input 
        name='status' 
        placeholder='Status'
        value={todo.status} 
        onChange={inputChanged}/>
        
      <button onClick={addTodo}>Add</button>
      <table>
        <tbody>
          {
            todos.map((todo, index) => 
              <tr key={index}>
                <td>{todo.description}</td>
                <td>{todo.date}</td>
                <td>{todo.status}</td>
              </tr>
            )
          }
        </tbody>
      </table>
    </>
  )
}

export default App
