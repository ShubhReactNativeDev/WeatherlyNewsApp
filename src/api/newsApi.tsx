import axios from "axios";

const NEWS_KEY = "84fb581eee61443a8e92db3da8e20b09";
const NEWS_BASE_URL = "https://newsapi.org/v2";

const weatherNewsMapping:any ={
  Cold: ["death", "crash", "unemployment", "poverty", "inflation", "suicide"],
  Cool: ["attack", "terror", "war", "violence", "threat", "crime"],
  Hot: ["success", "celebrate", "win", "growth", "hope", "festival"],
}


export const fetchNews = async (val: string) => {
  const categories = weatherNewsMapping[val] || weatherNewsMapping["Default"];
  const query = categories.join(" OR "); // search multiple categories
  console.log(' query ', query)
  const url = `${NEWS_BASE_URL}/everything?q=${query}&pageSize=5&apiKey=${NEWS_KEY}`;
  const response = await axios.get(url);
  return response.data.articles;
  // const res = await axios.get(`${NEWS_BASE_URL}/everything`, {
  //   params: {
  //     q: query,
  //     language: "en",
  //     sortBy: "publishedAt",
  //     apiKey: NEWS_KEY,
  //   },
  // });
  // return res.data.articles;
};
