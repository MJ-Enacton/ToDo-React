import React, { createContext, useEffect, useState } from "react";

export const TaskContext = createContext(null);

const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState(() => {
    const stored = localStorage.getItem("todo");
    return stored ? JSON.parse(stored) : [];
  });

  const addTask = (todo) => {
    setTasks((prev) => [
      ...prev,
      {
        id: Date.now(),
        todo,
        completed: false,
        createdAt: new Date().toISOString(),
      },
    ]);
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((p) => (p.id === id ? { ...p, completed: !p.completed } : p)),
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((p) => p.id !== id));
  };

  useEffect(() => {
    localStorage.setItem("todo", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <TaskContext.Provider value={{ tasks, addTask, toggleTask, deleteTask }}>
      {children}
    </TaskContext.Provider>
  );
};

export default TaskProvider;
