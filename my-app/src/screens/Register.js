import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import UserList from "./UserList";
function expensiveCalculation(num) {
  for (let i = 0; i < 10000000; i++) {
    num += 1;
  }
  return num;
}

const Register = () => {
  const [count, setCount] = useState(0);
  const [todos, setTodos] = useState([]);
  const calculation = useMemo(() => expensiveCalculation(count), [count]);

  function increment() {
    setCount((c) => c + 1);
    console.log(count);
  }
  const addTodo = () => {
    setTodos((t) => [...t, "task set"]);
  };

  return (
    <div>
      <div>
        <h1>todo task</h1>
        {todos.map((todo, index) => {
          return <p key={index}>{todo}</p>;
        })}
        <button onClick={addTodo}>add TODO</button>
        <hr />
        <div>
          <p>count{count}</p>
          <button onClick={increment}>+--add</button>
          <h3>expensive Calculation</h3>
          {calculation}
        </div>
      </div>
      <Link to="user" element={<UserList />}>
        tap
      </Link>
    </div>
  );
};

export default Register;
