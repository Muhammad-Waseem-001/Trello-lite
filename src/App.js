// src/App.js
import React, { useState, useEffect } from "react";
import Board from "./components/Board";
import Header from "./components/Header";
import { loadData, saveData } from "./utils/storage";
import { GlobalStyle } from "./styles";

function App() {
  const [lists, setLists] = useState([
    { id: "list-1", title: "Pending" },
    { id: "list-2", title: "In Progress" },
    { id: "list-3", title: "Completed" },
  ]);

  const [tasks, setTasks] = useState({
    "list-1": [],
    "list-2": [],
    "list-3": [],
  });

  useEffect(() => {
    const savedLists = loadData("lists");
    const savedTasks = loadData("tasks");
    if (savedLists && savedLists.length) setLists(savedLists);
    if (savedTasks && Object.keys(savedTasks).length) setTasks(savedTasks);
  }, []);

  useEffect(() => {
    saveData("lists", lists);
    saveData("tasks", tasks);
  }, [lists, tasks]);

  return (
    <>
      <GlobalStyle />
      <Header />
      <Board lists={lists} tasks={tasks} setTasks={setTasks} />
    </>
  );
}

export default App;