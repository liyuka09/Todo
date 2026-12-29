import React from 'react'
import TodoListİtem from '../todoListİtem/TodoListİtem'

const TodoList = ({todoData, delTodo, impTodo,doneTodo}) => {
  console.log(todoData, "todo list");
  return (
    <ul className="list-group">
  {
    todoData.map((el) => {
      return (
        <TodoListİtem
          key={el.id}
          title={el.title}
          id={el.id}
          delTodo={delTodo}
          impTodo={impTodo}
          doneTodo={doneTodo}
        />
      )
    })
  }
</ul>
  )
}

export default TodoList