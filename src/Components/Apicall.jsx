import axios from "axios";
import { useWeather } from "../Context/Weathercontext";

export const fetchWeather = async (text) => {
    // const { setforearr, setcity, text } = useWeather()
    const res = await axios.get(`https://api.weatherapi.com/v1/forecast.json?key=e48e6f81cf0f48ea831102532252107&q=${text}&days=15&aqi=no&alerts=no`);
    return res.data;

    return data.forecast.forecastday;
}