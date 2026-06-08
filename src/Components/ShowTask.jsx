import React, { useContext } from "react";
import { TaskContext } from "../Context/TaskContext";

const ShowTask = () => {
  const { tasks, deleteTask, toggleTask } = useContext(TaskContext);

  return (
    <div className="space-y-3">
      {tasks.length === 0 ? (
        <p className="text-center text-gray-500">No tasks yet 🚀</p>
      ) : (
        tasks.map((t) => (
          <div
            key={t.id}
            className="flex items-center justify-between bg-white shadow-md rounded-xl px-4 py-3 hover:shadow-lg transition"
          >
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={t.completed}
                onChange={() => toggleTask(t.id)}
                className="w-5 h-5 accent-indigo-600 cursor-pointer"
              />

              <p
                className={`text-lg ${
                  t.completed ? "line-through text-gray-400" : "text-gray-800"
                }`}
              >
                {t.todo}
              </p>
            </div>

            <button
              onClick={() => deleteTask(t.id)}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition cursor-pointer"
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default ShowTask;
