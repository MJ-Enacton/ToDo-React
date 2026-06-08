import React from "react";
import AddTask from "./Components/AddTask";
import ShowTask from "./Components/ShowTask";

function App() {
  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-100 to-purple-100 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl p-8">
        <h1 className="text-4xl font-bold text-center text-indigo-600 mb-8">
          My Todo App
        </h1>
        <AddTask />
        <ShowTask />
      </div>
    </div>
  );
}

export default App;
