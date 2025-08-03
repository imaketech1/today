import { useState } from 'react';

interface WeatherData {
  name: string;
  main: { temp: number };
  weather: { description: string; icon: string }[];
}

export default function WeatherWidget({ theme }: { theme: string }) {
  const [city, setCity] = useState('Delhi');
  const [data, setData] = useState<WeatherData | null>(null);
  const [isError, setIsError] = useState(false);
  const fetchWeather = async () => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_WEATHER_API_KEY}`
      );
      const json = await res.json();

      if (json.cod !== 200) {
        setData(null);
        setIsError(true);
        return;
      }

      setData(json);
      setIsError(false);
    } catch (error) {
      setIsError(true);
      setData(null);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCity(e.target.value);
    setIsError(false); 
  };

  return (
    <div className="w-full h-full flex flex-col justify-center items-center text-center text-sm font-sans">
      <label className="mb-1 text-base font-medium text-black dark:text-white">
        City Name:
      </label>

      <input
        value={city}
        onChange={handleInputChange}
        className={`w-10/12 p-2 mb-2 rounded-lg border text-black focus:outline-none focus:ring-2 ${
          isError
            ? 'border-red-500 placeholder-red-500 focus:ring-red-400'
            : 'border-gray-300 bg-white/80 focus:ring-blue-400'
        }`}
        placeholder={isError ? 'Enter correct city name' : 'Enter city'}
      />
{isError && (
  <p className="text-red-500 text-xs mb-2">City not found. Enter correct name.</p>
)}

      <button
        onClick={fetchWeather}
        className="w-10/12 py-2 px-4 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600 transition"
      >
        Weather Today
      </button>

      {data && (
        <div className="mt-4 space-y-1">
          <p className="text-base font-bold">{data.name}</p>
          <p className="text-lg">{data.main.temp}°C</p>
          <p className="capitalize text-sm">{data.weather[0].description}</p>
          <img
            className="mx-auto h-12"
            src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
            alt="icon"
          />
        </div>
      )}
    </div>
  );
}
