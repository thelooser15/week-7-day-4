import React from "react";
import TaskItem from "./TaskItem";

function TaskList({ tasks, removeTask, toggleTask }) {
  return (
    <ul data-testid="task-list">
      {tasks.length === 0 ? (
        <li>No tasks yet!</li>
      ) : (
        tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            removeTask={removeTask}
            toggleTask={toggleTask}
          />
        ))
      )}
    </ul>
  );
}

export default TaskList;
