import { render, screen, fireEvent } from '@testing-library/react';
import TaskInput from '../TaskInput';

test('input updates and adds task', () => {
  const addTask = jest.fn();
  render(<TaskInput addTask={addTask} />);

  const input = screen.getByPlaceholderText(/add a new task/i);
  fireEvent.change(input, { target: { value: 'Test Task' } });
  expect(input.value).toBe('Test Task');

  fireEvent.click(screen.getByText(/add/i));
  expect(addTask).toHaveBeenCalledWith('Test Task');
});
