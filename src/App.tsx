import "./App.css";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

export default function App() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>Todo App</h1>

      <TodoInput />
      <TodoList />
    </div>
  );
}
