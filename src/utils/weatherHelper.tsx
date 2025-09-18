export const getTemperatureLabel = (temp: number): string => {
  if (temp <= 15) return "Cold";
  if (temp > 15 && temp <= 25) return "Cool";
  return "Hot";
};