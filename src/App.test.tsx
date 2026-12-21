import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the explorer heading and URL input', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'ArcGIS REST Service Explorer' })).toBeInTheDocument();
  expect(screen.getByPlaceholderText('https://example.com/arcgis/rest/services')).toBeInTheDocument();
});
