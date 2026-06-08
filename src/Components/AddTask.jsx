import React, { useContext, useState } from "react";
import { TaskContext } from "../Context/TaskContext";

const AddTask = () => {
  const [input, setInput] = useState("");
  const { addTask } = useContext(TaskContext);

  const handleAddTask = (e) => {
    e.preventDefault();

    if (!input.trim()) return;
    if (input.length > 50) return;

    addTask(input);
    setInput("");
  };

  return (
    <form onSubmit={handleAddTask} className="flex gap-3 mb-6">
      <input
        type="text"
        placeholder="Add a new task..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        maxLength={100}
        className="flex-1 px-4 py-3 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
      />

      <button
        type="submit"
        className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition duration-200 cursor-pointer"
      >
        Add
      </button>
    </form>
  );
};

export default AddTask;
