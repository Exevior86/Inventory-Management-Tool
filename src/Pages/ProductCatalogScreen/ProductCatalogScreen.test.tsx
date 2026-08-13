import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import ProductCatalogScreen from './ProductCatalogScreen';

describe('<ProductCatalogScreen />', () => {
  test('should mount', () => {
    render(<ProductCatalogScreen />);

    const productCatalogScreen = screen.getByTestId('ProductCatalogScreen');

    expect(productCatalogScreen).toBeInTheDocument();
  });
});
