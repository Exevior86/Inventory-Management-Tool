import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import NotFoundScreen from './NotFoundScreen';

describe('<NotFoundScreen />', () => {
  test('should mount', () => {
    render(<NotFoundScreen />);

    const notFoundScreen = screen.getByTestId('NotFoundScreen');

    expect(notFoundScreen).toBeInTheDocument();
  });
});
