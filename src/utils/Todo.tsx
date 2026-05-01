import { useState } from 'react'

export function Todo() {
    const [todos, setTodos] = useState<string[]>([]);
    const [value, setvalue] = useState<string>("");

    const addTodo = () => {
        todos.map((todo) => {
            console.log(todo);
        })
        setTodos([...todos, value]);
        setvalue("");
    }

    const deleteTodo = (index: number) => {
        setTodos(todos.filter((_, i) => i !== index));

        /*
        javascript map function :
        .map 
        .filter
        .find
        */
    }

    return <div>
        <h4>My Todo</h4>
        <ul>
            {todos.map((todo, index) => <li key={index}>{todo} <button onClick={() => deleteTodo(index)}>Delete</button></li>)}
        </ul>

        <div>
            <input type="text" value={value} onChange={(e) => setvalue(e.target.value)}/>
            <button onClick={addTodo}>Add</button>
        </div>
    </div>
}