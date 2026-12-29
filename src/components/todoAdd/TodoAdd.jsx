import React, {useState} from 'react'

const TodoAdd = ({onAddTodo}) => {
  const [inputText,setText]=useState("")
  const onİnput=(e)=>{
    setText(e.target.value)
  }
  return (
    <div className="d-flex">
      <input type='text' className="form-control" onChange={onİnput} value={inputText}/>
      <button className='btn btn-primary' onClick={()=>{
        if(inputText.trim()){
          onAddTodo(inputText)
          setText("")
        }
      }}>Add</button>
    </div>
  )
}

export default TodoAdd