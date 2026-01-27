import React, { useState } from 'react';

interface CitySearchProps {
    onSearch: (city: string) => void;
}

export function CitySearch({ onSearch }: CitySearchProps) {
    const [city, setCity] = useState('');
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const trimmedCity = city.trim();

        if (!trimmedCity) {
            setError('Please enter a city name');
            return;
        }

        if (trimmedCity.length < 2) {
            setError('City name must be at least 2 characters');
            return;
        }

        setError(null);
        onSearch(trimmedCity);
        setCity('');
    };

    return (
        <form onSubmit={handleSubmit} aria-label='Search for city weather'>
            <div>
                <label htmlFor='city-input'>City</label>
                <input type='text' id='city-input' value={city} onChange={(e) => {
                    setCity(e.target.value);
                    if (error) setError(null);
                }} placeholder="Enter city name..." aria-describedby={error ? 'city-error' : undefined}
                aria-invalid={error ? 'true' : 'false'}
                ></input>
            </div>
            {error && (
                <p id="city-error" role="alert">
                    {error}
                </p>
            )}
            <button type="submit">Search</button>
        </form>
    );
}