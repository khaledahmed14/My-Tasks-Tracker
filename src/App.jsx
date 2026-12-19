import React, { useState } from "react";

export default function App() {
  const [data, setData] = useState([
    { id: 1, name: "Learn HTML", completed: true },
    { id: 2, name: "Learn CSS", completed: false },
  ]);

  const [inputVal, setInputVal] = useState("");
  function addElm(e) {
    e.preventDefault();
    if (!inputVal.trim()) return;
    let arrCopy = [...data];
    arrCopy.push({
      id: Date.now(),
      name: inputVal,
      completed: false,
    });
    setData(arrCopy);
    setInputVal("");
  }
  function handleDelete(id) {
    let newArr = data.filter((el) => el.id !== id);
    setData(newArr);
  }
  function handlePackChange(id) {
    let newArr = data.map((el) => {
      return el.id !== id ? el : { ...el, completed: !el.completed };
    });
    setData(newArr);
  }
  const totalTasks = data.length;
  const completedTasks = data.reduce(
    (acc, el) => acc + (el.completed ? 1 : 0),
    0,
  );
  const percentage =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 p-8 flex flex-col items-center justify-between">
      <div className="w-full max-w-xl flex flex-col items-center">
        <h1 className="text-4xl font-extrabold mb-8 text-slate-900 tracking-tight">
          My Tasks Tracker
        </h1>
        <form
          onSubmit={addElm}
          className="flex gap-3 mb-10 w-full justify-center"
        >
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Add a new task"
            className="w-3/4 px-6 py-3 text-lg rounded-full bg-white text-slate-900 border-2 border-slate-300 focus:outline-none focus:border-indigo-500 shadow-sm"
          />
          <button
            type="submit"
            className="px-8 py-3 text-lg rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition-colors shadow-md"
          >
            Add Task
          </button>
        </form>
        <div className="w-full flex flex-col gap-4">
          {data.map((el) => (
            <div
              key={el.id}
              className="flex items-center justify-between bg-white px-8 py-5 rounded-full border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
            >
              <span
                className={`text-xl font-medium ${
                  el.completed
                    ? "line-through text-slate-400"
                    : "text-slate-800"
                }`}
              >
                {el.name}
              </span>
              <div className="flex items-center gap-5">
                <input
                  type="checkbox"
                  checked={el.completed}
                  onChange={() => handlePackChange(el.id)}
                  className="w-7 h-7 accent-indigo-600 cursor-pointer rounded"
                />
                <button
                  onClick={() => handleDelete(el.id)}
                  className="w-12 h-12 flex items-center justify-center rounded-full text-red-600  font-bold text-3xl leading-none transition-colors"
                  title="Delete Task"
                >
                  &times;
                </button>
              </div>
            </div>
          ))}
        </div>
        {data.length > 0 && (
          <button
            onClick={() => setData([])}
            className="mt-8 px-6 py-2 rounded-full bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 transition-colors text-base font-semibold"
          >
            Clear List
          </button>
        )}
      </div>
      <footer className="mt-12 text-center text-lg font-semibold text-slate-600 bg-white px-8 py-4 rounded-full border border-slate-200 shadow-sm">
        {totalTasks === 0 ? (
          <span>Start adding some tasks to your list!</span>
        ) : (
          <span>
            You have <strong className="text-indigo-600">{totalTasks}</strong>{" "}
            tasks on your list, and you already finished{" "}
            <strong className="text-green-600">{completedTasks}</strong> (
            {percentage}%)
          </span>
        )}
      </footer>
    </div>
  );
}
