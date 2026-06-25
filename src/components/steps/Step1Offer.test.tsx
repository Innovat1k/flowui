import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'jotai';
import { Step1Offer } from './Step1Offer';

describe('Step1Offer Component', () => {
  it('renders the email input and submit button', () => {
    render(
      <Provider>
        <Step1Offer />
      </Provider>
    );

    expect(screen.getByLabelText(/professional email/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /continue/i })).toBeInTheDocument();
  });

  it('disables the submit button when email is invalid', async () => {
    const user = userEvent.setup();
    render(
      <Provider>
        <Step1Offer />
      </Provider>
    );

    const input = screen.getByLabelText(/professional email/i);
    const button = screen.getByRole('button', { name: /continue/i });

    expect(button).toBeDisabled();

    await user.type(input, 'invalid-email');
    expect(button).toBeDisabled();
    expect(screen.getByRole('alert')).toHaveTextContent(/invalid email address/i);

    await user.clear(input);
    await user.type(input, 'test@example.com');
    expect(button).toBeEnabled();
  });
});