import { render, screen } from '@testing-library/react';
import App from './App';

describe('App Component', () => {
  test('renders To-Do List heading', () => {
    render(<App />);
    const heading = screen.getByText(/To-Do List/i);
    expect(heading).toBeInTheDocument();
  });

  test('renders TaskInput component', () => {
    render(<App />);
    const input = screen.getByPlaceholderText(/add a new task/i);
    expect(input).toBeInTheDocument();
  });

  test('renders TaskList component', () => {
    render(<App />);
    // Initially, there should be no tasks, but TaskList should be present
    const list = screen.getByTestId('task-list');
    expect(list).toBeInTheDocument();
  });
});
