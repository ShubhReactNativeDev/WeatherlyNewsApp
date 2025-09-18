import axios from "axios";

const API_KEY = "73eb1a77e53758b339b66ac0b6e59ccc"; 
const BASE_URL = "https://api.openweathermap.org/data/2.5";

interface Coordinates {
    latitude: number;
    longitude: number;
}

// Generic request function
export const fetchWeatherByLocation = async (coord: Coordinates, query:string) => {
  try {
    const url = `${BASE_URL}/${query}?lat=${coord?.latitude}&lon=${coord?.longitude}&appid=${API_KEY}&units=metric`
    const response = await axios.get(url);
    return response.data;
  } catch (error: any) {
    console.error("Error fetching weather:", error.message);
    throw error;
  }
};
