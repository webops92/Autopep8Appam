// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Autopep8Appam title', () => {
    render(<App />);
    const titleElement = screen.getByText(/Autopep8Appam/i);
    expect(titleElement).toBeInTheDocument();
});
