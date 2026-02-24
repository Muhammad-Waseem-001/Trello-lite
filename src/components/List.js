// src/components/List.js
import React, { useState } from "react";
import Task from "./Task";
import { Droppable } from "react-beautiful-dnd";
import styled from "styled-components";

// Styled components
const ListContainer = styled.div`
  background: rgba(20, 20, 20, 0.8);
  backdrop-filter: blur(5px);
  border: 1px solid #00f3ff;
  box-shadow: 0 0 15px rgba(0, 243, 255, 0.1);
  border-radius: 16px;
  width: 300px;
  min-width: 300px;
  padding: 20px;
  margin-right: 0;
  min-height: 200px;
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
  scroll-snap-align: start;

  &:hover {
    box-shadow: 0 0 25px rgba(0, 243, 255, 0.3);
    border-color: #fff;
  }

  @media (max-width: 480px) {
    width: 85vw;
    min-width: 85vw;
  }
`;

const ListTitle = styled.h2`
  margin-bottom: 20px;
  color: #00f3ff;
  font-weight: 700;
  text-transform: uppercase;
  font-size: 1.4rem;
  text-shadow: 0 0 10px rgba(0, 243, 255, 0.8);
  letter-spacing: 1px;
  border-bottom: 1px solid rgba(0, 243, 255, 0.3);
  padding-bottom: 10px;
`;

const AddTaskInput = styled.input`
  padding: 14px;
  border-radius: 8px;
  border: 1px solid #333;
  background: #000;
  margin-top: auto;
  font-size: 1rem;
  font-weight: 500;
  color: #fff;
  transition: 0.3s;

  &:focus {
    outline: none;
    border-color: #00f3ff;
    box-shadow: 0 0 15px rgba(0, 243, 255, 0.5);
  }
`;

// Main component
const List = ({ list, tasks, addTask, editTask, deleteTask }) => {
  const [newTask, setNewTask] = useState("");

  const handleAddTask = () => {
    if (!newTask.trim()) return;
    addTask(list.id, newTask);
    setNewTask("");
  };

  return (
    <Droppable
  droppableId={list.id}
  isDropDisabled={false}        // required boolean
  isCombineEnabled={false}      // required boolean
  ignoreContainerClipping={false} // required boolean
>
  {(provided) => (
    <ListContainer ref={provided.innerRef} {...provided.droppableProps}>
      <ListTitle>{list.title}</ListTitle>
      {/* Tasks go here */}
      {tasks.map((task, index) => (
        <Task
          key={task.id}
          task={task}
          index={index}
          editTask={(id, content) => editTask(list.id, id, content)}
          deleteTask={(id) => deleteTask(list.id, id)}
        />
      ))}
      {provided.placeholder}

      {/* Add task input */}
      <AddTaskInput
        type="text"
        placeholder="Add a task..."
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleAddTask()}
      />
    </ListContainer>
  )}
</Droppable>
  );
};

export default List;