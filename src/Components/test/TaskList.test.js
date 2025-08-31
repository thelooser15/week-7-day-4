import { render, screen } from "@testing-library/react";
import TaskList from "../TaskList";

const tasks = [
  { id: 1, text: "Task 1", completed: false },
  { id: 2, text: "Task 2", completed: true },
];

test("renders all tasks", () => {
  render(
    <TaskList tasks={tasks} removeTask={() => {}} toggleTask={() => {}} />
  );
  expect(screen.getByText("Task 1")).toBeInTheDocument();
  expect(screen.getByText("Task 2")).toBeInTheDocument();
});
