import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { WeatherData, WeatherDisplay } from '../components/WeatherDisplay';

describe('WeatherDisplay', () => {
    const mockWeather: WeatherData = {
        city: 'Seattle',
        temperature: 55,
        condition: 'Cloudy',
        humidity: 78
    };

    it('display the city name', () => {
        render(<WeatherDisplay weather={mockWeather} />);
        expect(screen.getByRole('heading', { name: /seattle/i })).toBeInTheDocument();
    });

    it('display the temperature with accessible label', () => {
        render(<WeatherDisplay weather={mockWeather} />);
        expect(screen.getByLabelText(/temperature/i)).toHaveTextContent('55°F');
    });

    it('displays the weather conditions', () => {
        render(<WeatherDisplay weather={mockWeather} />);
        expect(screen.getByText(/cloudy/i)).toBeInTheDocument();
    });

    it('displays humidity percentage', () => {
        render(<WeatherDisplay weather={mockWeather} />);
        expect(screen.getByText(/humidity: 78%/i)).toBeInTheDocument();
    });

    it('wraps weather info in a labeled article', () => {
        render(<WeatherDisplay weather={mockWeather} />);
        expect(screen.getByRole('article', { name: /weather for seattle/i})).toBeInTheDocument();
    });
});