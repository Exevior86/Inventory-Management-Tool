import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import POSRegister from './POSRegister';

describe('<POSRegister />', () => {
  test('should mount', () => {
    render(<POSRegister />);

    const posRegister = screen.getByTestId('POSRegister');

    expect(posRegister).toBeInTheDocument();
  });
});
