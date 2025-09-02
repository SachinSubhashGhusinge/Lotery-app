import { useState } from "react";
import { v4 as uuidv4 } from 'uuid'
export default function TodoList() {
    let [todo, setTodo] = useState([{ task: "Sample Todo", id: uuidv4() , isDone:false }]);
    let [newTodo, setNewTodo] = useState("");

    let addNewTask = () => {
        setTodo((prevTodo) => {
            return [...todo, { task: newTodo, id: uuidv4() }]
        })
        setNewTodo("");
    }

    let updateTodoValue = (event) => {
        setNewTodo(event.target.value);
    };

    let deleteTodo = (id) => {
        setTodo((prevTodo) => prevTodo.filter((prevTodo) => prevTodo.id != id));
    }

    let upperCaseAll = () => {
        setTodo((prevTodo)=>prevTodo.map((todo) => {
            return {
                ...todo,
                task: todo.task.toUpperCase()
            };
        })
    );
    }
    let allDone = () => {
        setTodo((prevTodo)=>prevTodo.map((todo) => {
            return {
                ...todo,
                isDone: true,
            };
        })
    );
    }

    let toUpperCaseOne =(id)=>{
             setTodo((prevTodo)=>prevTodo.map((todo) => {
           if(todo.id == id){
             return {
                ...todo,
                task: todo.task.toUpperCase()
            }
           }else
            return todo;
        })
    );
    } 
    let markAsDone =(id)=>{
             setTodo((prevTodo)=>prevTodo.map((todo) => {
           if(todo.id == id){
             return {
                ...todo,
                isDone : true
            }
           }else
            return todo;
        })
    );
    } 

    

    return (
        <>
            <input placeholder="Enter New todo" value={newTodo} onChange={updateTodoValue} />
            <button onClick={addNewTask}>Submit</button>
            <br /><br /><br /><br /><br /><br /><br /><hr />

            <h1>Task Todo</h1>
            <ul>
                {todo.map((todo) => (
                    <li key={todo.id}>
                        <span style={todo.isDone? {textDecorationLine: "line-through"}:{}}>{todo.task}</span>
                        &nbsp;&nbsp;&nbsp;
                        <button onClick={() => deleteTodo(todo.id)}>Delete</button>
                        <button onClick={() => toUpperCaseOne(todo.id)}>Uppercase</button>
                        <button onClick={() => markAsDone(todo.id)}>Mark as done</button>
                        
                    </li>
                ))
                }
            </ul>
            <button onClick={upperCaseAll}>Uppercase All</button>
            <button onClick={allDone}>Mark As All Done</button>
        </>
    )
}