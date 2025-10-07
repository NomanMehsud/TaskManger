import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteTask, toggleTask, updateTask } from "../features/task/taskSlice";

const TaskList = () => {
  const { items, filter } = useSelector((state) => state.task);
  const dispatch = useDispatch();

  const [showModal, setShowModal] = useState(false);
  const [editText, setEditText] = useState("");
  const [editId, setEditId] = useState(null);

  const filteredTasks =
    filter === "completed"
      ? items.filter((t) => t.completed)
      : filter === "pending"
      ? items.filter((t) => !t.completed)
      : items;

  const handleEditClick = (task) => {
    setEditId(task.id);
    setEditText(task.text);
    setShowModal(true);
  };

  const handleSave = () => {
    dispatch(updateTask({ id: editId, newText: editText }));
    setShowModal(false);
    setEditId(null);
  };

  return (
    <div className="p-4 w-[400px]">
      {filteredTasks.map((task) => (
        <div
          key={task.id}
          className="flex items-center justify-between bg-gray-100 rounded-md px-3 py-2 mb-2"
        >
          <span className={`${task.completed ? "line-through" : ""}`}>
            {task.text}
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => dispatch(toggleTask(task.id))}
              className="text-white px-2 py-1 bg-blue-600 rounded-md"
            >
              {task.completed ? "Undo" : "Done"}
            </button>
            <button
              onClick={() => handleEditClick(task)}
              className="bg-yellow-500 text-white px-2 py-1 rounded-md"
            >
              Edit
            </button>
            <button
              onClick={() => dispatch(deleteTask(task.id))}
              className="bg-red-500 text-white px-2 py-1 rounded-md"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
      
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg w-[90%] max-w-md">
            <h2 className="text-xl font-semibold mb-4">Edit Task</h2>
            <input
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              className="w-full border px-3 py-2 rounded-md focus:outline-blue-500"
            />

            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskList;
