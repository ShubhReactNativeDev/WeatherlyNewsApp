import { useEffect, useState } from "react";
import {
  FlatList,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {fetchWeatherByLocation } from "../api/weatherApi";
import { fetchNews } from "../api/newsApi";
import { getTemperatureLabel } from "../utils/weatherHelper";
import LocationComponent from "../utils/CurrentLocation";
interface WeatherData {
  name: string;
  main: {
    temp: number;
  };
  weather: {
    main: string;
    description: string;
  }[];
}

interface ForecastItem {
  dt_txt: string;
  main: {
    temp: number;
  };
  weather: {
    main: string;
  }[];
}

interface NewsArticle {
  title: string;
  description?: string;
  url: string;
  source: {
    name: string;
  };
}
const Home = ({ navigation }: any) => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastItem[]>([]);
  const [news, setNews] = useState<NewsArticle[]>([]);

  useEffect(() => {
    loadWeather();
  }, []);

  const loadWeather = async () => {
    try {
      await LocationComponent.getCurrentLocation(async (coords) => {
        if (coords) {
          // Current weather
          const weatherData = await fetchWeatherByLocation(coords, "weather");
          setWeather(weatherData);
          // 5-day forecast
          const forecastData = await fetchWeatherByLocation(coords, "forecast");
          const daily = forecastData.list.filter((item: any) =>
            item.dt_txt.includes("12:00:00")
          );
          setForecast(daily);

          // Related news
          const condition = getTemperatureLabel(weatherData.main.temp);
          const newsData = await fetchNews(condition);
          setNews(newsData);
        }
      });
    } catch (err) {
      console.log("Error:", err);
    }
  };

  return (
    <>
      {weather && (
        <View style={styles.container}>
          <View style={styles.weatherBox}>
            {/* <TouchableOpacity
              activeOpacity={1}
              onPress={() => {
                navigation.navigate("Setting");
              }}
            > */}
              <Text style={styles.city}>{weather.name}</Text>
            {/* </TouchableOpacity> */}

            <Text style={styles.temp}>{weather.main.temp}°C</Text>
            <Text style={styles.condition}>
              {weather.weather[0].description}
            </Text>
          </View>
          <Text style={styles.heading}>5-Day Forecast</Text>
          <View style={{ height: 90 }}>
            <FlatList
              data={forecast}
              horizontal
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item }) => (
                <View style={styles.forecastBox}>
                  <Text style={styles.forecastDate}>
                    {new Date(item.dt_txt).toDateString().slice(0, 10)}
                  </Text>
                  <Text style={styles.forecastTemp}>{item.main.temp}°C</Text>
                  <Text style={styles.forecastCond}>
                    {item.weather[0].main}
                  </Text>
                </View>
              )}
            />
          </View>
          <Text style={styles.heading}>Related News</Text>
          <FlatList
            data={news}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <View style={styles.article}>
                <Text style={styles.title}>{item.title}</Text>
                {item.description ? (
                  <Text numberOfLines={2} style={styles.description}>
                    {item.description}
                  </Text>
                ) : null}
                <Text style={styles.source}>Source: {item.source.name}</Text>
                <TouchableOpacity
                  activeOpacity={0.6}
                  onPress={() => Linking.openURL(item.url)}
                >
                  <Text style={styles.link}>Tap to read full article</Text>
                </TouchableOpacity>
              </View>
            )}
          />
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f8f9fa" },
  weatherBox: { alignItems: "center", marginBottom: 20 },
  city: { fontSize: 22, fontWeight: "600" },
  temp: { fontSize: 40, fontWeight: "bold", color: "#0077b6" },
  condition: { fontSize: 18, color: "#555" },
  heading: { fontSize: 20, marginVertical: 10, fontWeight: "600" },

  forecastBox: {
    padding: 10,
    marginRight: 10,
    backgroundColor: "#e6f2ff",
    borderRadius: 8,
    alignItems: "center",
  },
  forecastDate: { fontSize: 14, fontWeight: "500" },
  forecastTemp: { fontSize: 18, fontWeight: "bold", color: "#0077b6" },
  forecastCond: { fontSize: 14, color: "#333" },

  article: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  title: { fontSize: 16, fontWeight: "500" },

  description: {
    fontSize: 14,
    color: "#444",
    marginBottom: 4,
  },
  source: {
    fontSize: 12,
    color: "#777",
  },
  link: {
    fontSize: 12,
    color: "#0077b6",
    marginTop: 2,
  },
});
export default Home;
