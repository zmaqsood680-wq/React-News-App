// import "./componenets/header/Header";
import Header from "../src/components/header/Header";
import NewsList from "../src/components/NewsList";
import { newsData } from "../src/utils/data";
import "../src/Style.css"
import { useState } from "react";

export default function App() {
  const [active, setActive] = useState(false);
  const [keywords, setKeywords] = useState('');
  const [news, setNews] = useState(newsData);  

  const handleSearch = (event) => {
    const value = event.target.value;

    setKeywords(value);
    setActive(value !== '');

    const filtered = newsData.filter(item =>
      item.title.toLowerCase().includes(value.toLowerCase())
    );

    setNews(filtered);
  };

  return (
    <>
      <Header 
        setKeywords={setKeywords}  
        setActive={setActive} 
        active={active} 
        handleSearch={handleSearch} 
        keywords={keywords}
      /> 

      <NewsList news={news}/> 
    </>
  );
}