import { render, screen } from '@testing-library/react';
import App from './App';

test('renders sign in screen', () => {
  render(<App />);
  const titleElement = screen.getByText(/Welcome Back/i);
  expect(titleElement).toBeInTheDocument();
});

