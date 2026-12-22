import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('shows project description and category tags when a portfolio item is opened', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /Certificate of Recognition/ }));

  expect(screen.getByText(/Certificates of Recognition awarded by Passi City College/)).toBeInTheDocument();
  expect(screen.getByRole('list', { name: 'Project categories' })).toHaveTextContent('Certificate');
  expect(screen.getByRole('list', { name: 'Project categories' })).toHaveTextContent('School Layout');
});
