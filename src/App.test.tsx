import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche le tableau de bord WellBase', () => {
  render(<App />);
  const titleElements = screen.getAllByText(/WellBase/i);
  expect(titleElements.length).toBeGreaterThan(0);
});
