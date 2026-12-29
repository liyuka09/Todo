import React, { useState } from "react";
import AppHeader from "./components/appHeader/AppHeader";
import TodoSearch from "./components/todoSearch/TodoSearch";
import TodoList from "./components/todoList/TodoList";
import TodoAdd from "./components/todoAdd/TodoAdd";

const App = () => {
  const[data, setData]=useState( [
    {title:"learn React", id:1, done:false, important:false},
   {title:"practice HTML", id:2, done:false, important:false},
    {title:"practice CSS", id:3, done:false, important:false},
    {title:"practice JS", id:4, done:false, important:false},
    {title:"running", id:5, done:false, important:false},
  ])
  const [text,setText]=useState("")
  const [btnStatus, setBtnstatus]=useState("All") //active , done
  const onSetText=(title)=>{
    setText(title)
  }
  const onDelTodo=(id)=>{
console.log(id);
const newData=data.filter(el=>el.id!==id)
console.log(newData);
setData(newData)
  }
  const onİmpTodo=(id)=>{
    const index=data.findIndex(el=>el.id===id)
    const before=data.slice(0, index)
    const after=data.slice(index+1)
    const oldTodo=data[index]
    const updTodo={...oldTodo, important:!oldTodo.important}
    setData([...before,updTodo, ...after])   
  }
const searchTodo=(todos, textSearch)=>{
  if(textSearch.length===0){
    return todos 
  }
  return todos.filter(todo=>{
    return todo.title.toLowerCase().indexOf(textSearch.toLowerCase())>-1
  })
}
const addTodo=(text)=>{
const ids=data.map(el=>el.id)
const newTodo={title:text, done:false, important:false, id:ids.at(-1)+1 || 1}
setData([...data,newTodo])

   }
   const onSetBtn=(name)=>{
    setBtnstatus(name)
   }

const filter=(todos,btnStatus)=>{
  switch(btnStatus){
    case "All":
      return todos;
      case "Active":
        return todos.filter(todo=>!todo.done)
        case "Done":
          return todos.filter(todo=>todo.done)
          default:
            return todos
  }
}


  const done=data.filter(el=>el.done).length
  const active=data.length-done

  const onDoneTodo=(id)=>{
 const index=data.findIndex(el=>el.id===id)
    const before=data.slice(0, index)
    const after=data.slice(index+1)
    const oldTodo=data[index]
    const updTodo={...oldTodo,done:!oldTodo.done}
    setData([...before,updTodo, ...after])   
  }
  const updateData=filter(searchTodo(data,text), btnStatus)
  return (
    <div style={{width:"500px", margin:"0 auto"}}>
      <AppHeader done={done} active={active}/>
      <TodoSearch onSetText={onSetText} onSetBtn={onSetBtn} btnStatus={btnStatus}/>
      <TodoList todoData={data} delTodo={ onDelTodo} impTodo={onİmpTodo} doneTodo={onDoneTodo}/>
      <TodoAdd onAddTodo={addTodo}/>
    </div>
  )
}
export default App