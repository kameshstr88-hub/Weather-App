import { useState } from "react";
import axios from "axios";

function Weather() {

    const [city, setCity] = useState("");
    const [weather, setWeather] = useState("");
    const [temp, setTemp] = useState("");
    const [desc, setDesc] = useState("");
    const [loading, setLoading] = useState(false);

    function handleCity(evt) {
        setCity(evt.target.value);
    }

    function getWeather() {

        if (!city.trim()) {
            alert("Please enter a city name");
            return;
        }

        setLoading(true);

        axios.get(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=db30f293f2713be7c1f1d4d4e785ea60&units=metric`
        )
        .then(function (response) {
            setWeather(response.data.weather[0].main);
            setDesc(response.data.weather[0].description);
            setTemp(response.data.main.temp);
            setLoading(false);
        })
        .catch(function () {
            alert("City not found");
            setLoading(false);
        });
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-900 via-black to-purple-900 flex items-center justify-center px-4">

            <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl w-full max-w-md shadow-2xl text-white transition-all duration-500 hover:scale-105">

                <h1 className="text-3xl font-bold text-center mb-2">
                     Weather Report
                </h1>

                <p className="text-center text-sm text-gray-300 mb-6">
                    Get real-time weather updates instantly
                </p>

                <div className="flex gap-2">
                    <input
                        onChange={handleCity}
                        value={city}
                        type="text"
                        placeholder="Enter your City Name"
                        className="flex-1 rounded-xl text-black p-3 outline-none focus:ring-2 focus:ring-blue-400"
                        onKeyDown={(e) => e.key === "Enter" && getWeather()}
                    />

                    <button
                        onClick={getWeather}
                        className="bg-gradient-to-r from-blue-500 to-purple-500 px-4 rounded-xl font-semibold hover:opacity-90 transition"
                    >
                        Search
                    </button>
                </div>

                {loading && (
                    <p className="text-center mt-4 animate-pulse">
                        Loading...
                    </p>
                )}

                {weather && !loading && (
                    <div className="mt-8 text-center transition-all duration-500">

                       <h2 className="text-5xl font-bold mb-2">
                            {temp}°C
                        </h2>

                        <h3 className="text-xl font-semibold">
                            {weather}
                        </h3>

                        <p className="text-gray-300 capitalize">
                            {desc}
                        </p>
                    </div>
                )}

            </div>

        </div>
    );
}

export default Weather;