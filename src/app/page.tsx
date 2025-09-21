"use client";

import { useState, useEffect } from "react";

export default function TimeTrackerPage() {
  const [entries, setEntries] = useState<any[]>([]);
  const [task, setTask] = useState("");
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("timeEntries");
    if (saved) setEntries(JSON.parse(saved));

    const theme = localStorage.getItem("timeTheme");
    if (theme === "dark") setDarkMode(true);
  }, []);

  useEffect(() => {
    localStorage.setItem("timeEntries", JSON.stringify(entries));
  }, [entries]);

  useEffect(() => {
    localStorage.setItem("timeTheme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const startTask = () => {
    if (!task.trim()) return;
    setStartTime(new Date());
  };

  const stopTask = () => {
    if (!startTime) return;
    const end = new Date();
    const newEntry = {
      task,
      start: startTime.toLocaleTimeString(),
      end: end.toLocaleTimeString(),
      duration: ((end.getTime() - startTime.getTime()) / 1000 / 60).toFixed(1) + " min"
    };
    setEntries([...entries, newEntry]);
    setTask("");
    setStartTime(null);
  };

  const clearEntries = () => {
    setEntries([]);
    localStorage.removeItem("timeEntries");
  };

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-between p-6 transition-colors ${
        darkMode ? "bg-gray-900 text-white" : "bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-black"
      }`}
    >
      {/* Header */}
      <header className={`w-full max-w-3xl flex justify-between items-center p-4 ${darkMode ? "bg-gray-800" : "bg-white shadow"} rounded-xl`}>
        <h1 className="text-xl font-bold">⏱ Time Tracker</h1>
        <div className="flex space-x-2">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-3 py-1 rounded-full bg-yellow-400 text-black text-sm hover:bg-yellow-500"
          >
            {darkMode ? "Light" : "Dark"}
          </button>
          <button
            onClick={clearEntries}
            className="px-3 py-1 rounded-full bg-red-500 text-white text-sm hover:bg-red-600"
          >
            Clear
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 w-full max-w-3xl mt-6 space-y-4">
        <div className="flex space-x-2">
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter task..."
            className={`flex-1 px-4 py-2 rounded-lg border focus:outline-none ${darkMode ? "bg-gray-800 border-gray-600 text-white" : "bg-white border-gray-300"}`}
          />
          {startTime ? (
            <button onClick={stopTask} className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600">Stop</button>
          ) : (
            <button onClick={startTask} className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">Start</button>
          )}
        </div>

        {/* Entries List */}
        <div className={`${darkMode ? "bg-gray-800" : "bg-white"} rounded-xl shadow p-4 space-y-2 max-h-96 overflow-y-auto`}>
          {entries.length === 0 && <p className="text-sm text-gray-400">No tasks tracked yet.</p>}
          {entries.map((e, idx) => (
            <div key={idx} className="flex justify-between text-sm border-b border-gray-300 py-1">
              <span className="font-medium">{e.task}</span>
              <span>{e.start} - {e.end} ({e.duration})</span>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-3xl text-center text-sm mt-6 p-4 rounded-xl bg-gray-700 text-gray-200">
        © 2025 Time Tracker. All rights reserved.
      </footer>
    </div>
  );
}
