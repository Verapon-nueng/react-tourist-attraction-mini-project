import "./App.css";
import { useTrips } from "./hooks/useTrips";
import { useState } from "react";

function App() {
  const [keywords, setKeywords] = useState("");
  const { trips, isLoading, errorMessage } = useTrips(keywords);

  return (
    <div className="App">
      <h1 className="text-3xl font-bold text-sky-500">เที่ยวไหนดี</h1>
      <input
        type="text"
        value={keywords}
        onChange={(e) => setKeywords(e.target.value)}
        className="border"
      />
      {isLoading && <p>...</p>}
      {errorMessage && <p className="text-red-500">{errorMessage}</p>}
      <p>พบ {trips.length} ทริป</p>
    </div>
  );
}

export default App;
