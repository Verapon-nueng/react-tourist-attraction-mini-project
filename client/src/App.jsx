import "./App.css";
import { useTrips } from "./hooks/useTrips";
import { useState } from "react";
import { SearchBar } from "./component/SearchBar";

function App() {
  const [keywords, setKeywords] = useState("");
  const { trips, isLoading, errorMessage } = useTrips(keywords);

  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="mb-8 text-center text-6xl font-semibold text-sky-500">
        เที่ยวไหนดี
      </h1>
      <SearchBar keywords={keywords} onKeywordsChange={setKeywords} />
      {isLoading && <p className="mt-8 text-center text-gray-500">โหลดข้อมูล...</p>}
      {errorMessage && <p className="mt-8 text-center text-red-500">{errorMessage}</p>}
      <p className="mt-8 text-center">พบ {trips.length} ทริป</p>
    </main>
  );
}

export default App;
