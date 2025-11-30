import { User } from "./api/user/route";

type WeatherApiResponse = {
  latitude: number;
  longitude: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;
  current_weather_units: {
    time: string;
    interval: string;
    temperature: string;
    windspeed: string;
    winddirection: string;
    weathercode: string;
  };
  current_weather: {
    time: string;
    interval: number;
    temperature: number;
    windspeed: number;
    winddirection: number;
    is_day: number;
    weathercode: number;
  };
};

export default async function Home() {
  let response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=44.7759&longitude=17.1856&current_weather=true");
  let weatherData : WeatherApiResponse = await response.json();

  let userReponse = await fetch("http://localhost:3000/api/user");
  let userData: User = await userReponse.json();

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div>Trenutna temperature: {weatherData.current_weather.temperature} °C</div>
        <div>Korisnik
          <div>Ime: {userData.name}</div>
          <div>Email: {userData.email}</div>
        </div>
      </main>
    </div>
  );
}
