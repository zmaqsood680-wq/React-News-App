// import { useState } from "react";
import Nav from "../header/Nav";

export default function Header({handleSearch, active ,keywords}) {
//   const [active, setactive] = useState(false);
//   const [keywords, setKeywords] = useState("");

//   function handleChange(event) {
//     const value =( event.target.value);
//     setKeywords(value);
//     setactive(value !== "");
    
   
//     getkeywords(value);
//   }

  return (
    <header style={{ background: active ? "red" : "blue" }}>
      <div className="logo">Zahid News</div>

      <input
        type="text"
        value={keywords}
        onChange={handleSearch}
      />

      <Nav />
    </header>
  );
}