import React, { useState } from "react";
import { getWeather } from "../services/api";

const Weather = () => {
    const [city, setCity] = useState("");
    const [data, setData] = useState(null);

    const handleSearch = async () => {
        try {
            const res = await getWeather(city);
            setData(res.data);
        } catch {
            alert("Error fetching weather");
        }
    };

    return (
        <div>
            <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Enter city"
            />
            <button onClick={handleSearch}>Search</button>

            {data && (
                <div>
                    <h2>{data.city}</h2>
                    <p>{data.temperature} °C</p>
                    <p>{data.description}</p>
                </div>
            )}
        </div>
    );
};

export default Weather;