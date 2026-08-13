import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import InventoryScreen from './InventoryScreen';

describe('<InventoryScreen />', () => {
  test('should mount', () => {
    render(<InventoryScreen />);

    const inventoryScreen = screen.getByTestId('InventoryScreen');

    expect(inventoryScreen).toBeInTheDocument();
  });
});
