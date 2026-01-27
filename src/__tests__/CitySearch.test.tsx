import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CitySearch } from '../components/CitySearch';

describe('CitySearch', () => {
  it('renders a labeled input and search button', () => {
    render(<CitySearch onSearch={vi.fn()} />);
    
    // getByRole with name - most specific and preferred
    expect(screen.getByRole('textbox', { name: /city/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /search/i })).toBeInTheDocument();
  });

  it('calls onSearch with the city name when submitted', async () => {
    const user = userEvent.setup();
    const handleSearch = vi.fn();
    
    render(<CitySearch onSearch={handleSearch} />);
    
    // Use getByRole for the textbox
    await user.type(screen.getByRole('textbox', { name: /city/i }), 'Portland');
    await user.click(screen.getByRole('button', { name: /search/i }));
    
    expect(handleSearch).toHaveBeenCalledWith('Portland');
  });

  it('shows error when submitting empty input', async () => {
    const user = userEvent.setup();
    const handleSearch = vi.fn();
    
    render(<CitySearch onSearch={handleSearch} />);
    
    await user.click(screen.getByRole('button', { name: /search/i }));
    
    expect(screen.getByRole('alert')).toHaveTextContent(/please enter a city/i);
    expect(handleSearch).not.toHaveBeenCalled();
  });

  it('does not show error initially', () => {
    render(<CitySearch onSearch={vi.fn()} />);
    
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('clears error when user starts typing', async () => {
    const user = userEvent.setup();
    
    render(<CitySearch onSearch={vi.fn()} />);
    
    // Trigger an error
    await user.click(screen.getByRole('button', { name: /search/i }));
    expect(screen.getByRole('alert')).toBeInTheDocument();
    
    // Start typing - use getByRole for specificity
    await user.type(screen.getByRole('textbox', { name: /city/i }), 'P');
    
    // Error should be gone
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});