import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { useDispatch, useSelector } from "react-redux";
import { addTask } from "./features/task/taskSlice";
import TaskList from "./component/TaskList";
import FilterTask from "./component/FilterTask";

function App() {
  const { items, filter } = useSelector((state) => state.task);
  const filtered =
    filter === "completed" ? items.filter((task) => task.completed) : items;
  console.log(items);
  const dispatch = useDispatch();

  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addTask(text));
    setText("");
  };

  return (
    <div className="w-[100%] h-[100vh] bg-gray-600 flex items-center justify-center">
      <div className="w-[500px] flex flex-col items-center bg-white p-3 gap-5 rounded-md">
        <h2 className="text-4xl font-bold">Task Manager</h2>
        {/* add task */}
        <form onSubmit={handleSubmit} className="flex ">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a task"
            className="p-2 outline-none border border-gray-300"
          />
          <button
            type="submit"
            className="text-white px-2 py-1 bg-blue-600"
          >
            Add
          </button>
        </form>

        <FilterTask />

        <div>
          {filtered.map((task) => (
            <TaskList key={task.id} task={task} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
