import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import WelcomeScreen from './WelcomeScreen';

describe('<WelcomeScreen />', () => {
  test('should mount', () => {
    render(<WelcomeScreen />);

    const welcomeScreen = screen.getByTestId('WelcomeScreen');

    expect(welcomeScreen).toBeInTheDocument();
  });
});
