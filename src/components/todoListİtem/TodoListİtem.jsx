import React, { Component } from 'react'

export default class TodoListİtem extends Component {
  render() {
    let clazz="";
    const {title, id, delTodo,  done, important, impTodo,doneTodo }=this.props
    if(important){
      clazz+="imp"
    }
    if(done){
      clazz+="done"
    }
    return (
<li className='list-group-item d-flex aligm-items-center'>
<span
onClick={()=>doneTodo(id)}
className='flex-grow-1 ${clazz}'>{title}</span>
<button
 className="btn btn-outline-danger"
 onClick={()=>delTodo(id)}><i className="bi bi-trash3-fill"></i></button>
<button  className="btn btn-outline-warning" onClick={()=>impTodo(id)}
><i className="bi bi-exclamation-octagon-fill"></i></button>
</li>   
    )
  }
}
