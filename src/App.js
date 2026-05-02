import React from "react";
import "./App.css";
import Counter from "./components/Counter";
import FormInput from "./components/FormInput";
import TodoList from "./components/TodoList";

function App() {
  return (
    <div className="App">
      <h1>State and Hooks Assessment</h1>

      <Counter />
      <FormInput />
      <TodoList />
    </div>
  );
}

export default App;
