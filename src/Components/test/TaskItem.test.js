import { render, screen, fireEvent } from "@testing-library/react";
import TaskItem from "../TaskItem";

const mockTask = { id: 1, text: "Test Task", completed: false };

test("task can be toggled and removed", () => {
  const toggleTask = jest.fn();
  const removeTask = jest.fn();

  render(
    <TaskItem task={mockTask} toggleTask={toggleTask} removeTask={removeTask} />
  );

  fireEvent.click(screen.getByRole("checkbox"));
  expect(toggleTask).toHaveBeenCalledWith(mockTask.id);

  fireEvent.click(screen.getByText(/remove/i));
  expect(removeTask).toHaveBeenCalledWith(mockTask.id);
});
