import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import ReportsScreen from './ReportsScreen';

describe('<ReportsScreen />', () => {
  test('should mount', () => {
    render(<ReportsScreen />);

    const reportsScreen = screen.getByTestId('ReportsScreen');

    expect(reportsScreen).toBeInTheDocument();
  });
});
