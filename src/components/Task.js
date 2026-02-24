// src/components/Task.js
import React, { useState } from "react";
import { Draggable } from "react-beautiful-dnd";
import styled from "styled-components";
import { motion } from "framer-motion";

const TaskContainer = styled(motion.div)`
  padding: 16px;
  margin-bottom: 16px;
  background: #1a1a1a;
  color: #fff;
  border: 1px solid #333;
  border-left: 4px solid #ff00ff;
  border-radius: 8px;
  cursor: grab;
  box-shadow: 0 4px 6px rgba(0,0,0,0.5);
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 500;
  transition: border-color 0.2s;

  &:hover {
    background: #252525;
    box-shadow: 0 0 15px rgba(255, 0, 255, 0.4);
    border-color: #ff00ff;
  }
`;

const TaskContent = styled.div`
  flex: 1;
  margin-right: 8px;
  word-break: break-word;
`;

const TaskInput = styled.input`
  flex: 1;
  margin-right: 8px;
  padding: 8px;
  border-radius: 4px;
  border: 1px solid #ff00ff;
  background: #000;
  color: #fff;
  outline: none;
  box-shadow: 0 0 5px #ff00ff;
`;

const Button = styled.button`
  background: transparent;
  border: 1px solid #ff00ff;
  border-radius: 4px;
  padding: 6px 12px;
  color: #ff00ff;
  cursor: pointer;
  font-size: 0.75rem;
  font-weight: 700;
  margin-left: 8px;
  box-shadow: 0 0 5px rgba(255, 0, 255, 0.2);
  transition: all 0.2s;
  text-transform: uppercase;

  &:hover {
    background: #ff00ff;
    color: #000;
    box-shadow: 0 0 15px #ff00ff;
    transform: scale(1.05);
  }
`;

const Task = ({ task, index, editTask, deleteTask }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(task.content);

  const handleSave = () => {
    editTask(task.id, text);
    setIsEditing(false);
  };

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided) => (
        <TaskContainer
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          layout
          whileHover={{ scale: 1.03, rotate: 0 }}
          whileTap={{ scale: 0.98 }}
        >
          {isEditing ? (
            <TaskInput
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSave()}
            />
          ) : (
            <TaskContent>{task.content}</TaskContent>
          )}

          {isEditing ? (
            <Button onClick={handleSave}>Save</Button>
          ) : (
            <>
              <Button onClick={() => setIsEditing(true)}>Edit</Button>
              <Button onClick={() => deleteTask(task.id)}>Delete</Button>
            </>
          )}
        </TaskContainer>
      )}
    </Draggable>
  );
};

export default Task;