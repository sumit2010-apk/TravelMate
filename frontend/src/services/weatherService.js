import axios from "axios";

const API_KEY = "54ab3a408aace7b85e0c56cb0fcb2178";

export const getWeather = async (city) => {

  const response = await axios.get(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
  );

  return response.data;
};