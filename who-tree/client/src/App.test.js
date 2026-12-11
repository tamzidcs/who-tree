import { render, screen } from '@testing-library/react';
import axios from 'axios';
import App from './App';

jest.mock('axios', () => {
  const get = jest.fn();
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
