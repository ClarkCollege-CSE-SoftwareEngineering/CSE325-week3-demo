import React from 'react';

export interface WeatherData {
    city: string;
    temperature: number;
    condition: string;
    humidity: number;
}

interface WeatherDisplayProps {
    weather: WeatherData;
}

export function WeatherDisplay({ weather }: WeatherDisplayProps) {
    return (
        <article aria-label={`Weather for ${weather.city}`}>
            <h2>{weather.city}</h2>
            <p>
                <span aria-label='Temperature'>{weather.temperature}°F</span>
                {' - '}
                <span>{weather.condition}</span>
            </p>
            <p>Humidity: {weather.humidity}%</p>
        </article>
    );
}