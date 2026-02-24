import React from "react";
import { DragDropContext } from "react-beautiful-dnd";
import styled from "styled-components";
import List from "./List";

const BoardContainer = styled.div`
  display: flex;
  padding: 30px;
  overflow-x: auto;
  width: 100%;
  height: calc(100vh - 100px);
  gap: 30px;
  align-items: flex-start;
  scroll-snap-type: x mandatory;

  @media (max-width: 768px) {
    padding: 20px;
    gap: 15px;
  }
`;

const Board = ({ lists, tasks, setTasks }) => {
  const safeTasks = { ...tasks };
  lists.forEach((list) => {
    if (!safeTasks[list.id]) safeTasks[list.id] = [];
  });

  const addTask = (listId, content) => {
    const id = "card-" + Date.now();
    const newTask = { id, content };
    setTasks({ ...safeTasks, [listId]: [...safeTasks[listId], newTask] });
  };

  const editTask = (listId, cardId, content) => {
    const updatedTasks = safeTasks[listId].map((card) =>
      card.id === cardId ? { ...card, content } : card
    );
    setTasks({ ...safeTasks, [listId]: updatedTasks });
  };

  const deleteTask = (listId, cardId) => {
    const updatedTasks = safeTasks[listId].filter((card) => card.id !== cardId);
    setTasks({ ...safeTasks, [listId]: updatedTasks });
  };

  const onDragEnd = (result) => {
    const { destination, source } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index)
      return;

    const sourceCards = Array.from(safeTasks[source.droppableId]);
    const [moved] = sourceCards.splice(source.index, 1);

    if (source.droppableId === destination.droppableId) {
      sourceCards.splice(destination.index, 0, moved);
      setTasks({ ...safeTasks, [source.droppableId]: sourceCards });
    } else {
      const destCards = Array.from(safeTasks[destination.droppableId]);
      destCards.splice(destination.index, 0, moved);
      setTasks({
        ...safeTasks,
        [source.droppableId]: sourceCards,
        [destination.droppableId]: destCards,
      });
    }
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <BoardContainer>
        {lists.map((list) => (
          <List
            key={list.id}
            list={list}
            tasks={safeTasks[list.id]}
            addTask={addTask}
            editTask={editTask}
            deleteTask={deleteTask}
          />
        ))}
      </BoardContainer>
    </DragDropContext>
  );
};

export default Board;