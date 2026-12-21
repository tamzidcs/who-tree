import { render, screen } from '@testing-library/react';
import axios from 'axios';
import { beforeEach, expect, test, vi } from 'vitest';
import App from './App';

vi.mock('axios', () => {
  const get = vi.fn();
  return {
    __esModule: true,
    default: { get },
    get,
  };
});

beforeEach(() => {
  axios.get.mockImplementation((url) => Promise.resolve({
    data: url.endsWith('/employees')
      ? { employees: [], employee_count: 0 }
      : [],
  }));
});

test('renders the employee directory', () => {
  render(<App />);
  expect(screen.getByText(/employee directory/i)).toBeInTheDocument();
});
