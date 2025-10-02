import { useDispatch, useSelector } from "react-redux";
// import { AddTodo } from "./AddTodo";
import { removeTodo } from "../features/todo/todoSlice";

export const Todo = () => {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  return (
    <div>
      <h3>todos</h3>
      {todos.map((todo) => (
        <li key={todo.id}>
          {todo.text}
          <button onClick={() => dispatch(removeTodo(todo.id))}>submit</button>
        </li>
      ))}
    </div>
  );
};
