import "./App.css";
import { useTrips } from "./hooks/useTrips";
import { useState } from "react";
import { SearchBar } from "./component/SearchBar";
import { TripCard } from "./component/TripCard";
import { addKeyword } from "./utils/addKeyword";

function App() {
  const [keywords, setKeywords] = useState("");
  const { trips, isLoading, errorMessage } = useTrips(keywords);

  const isEmpty = !isLoading && !errorMessage && trips.length === 0;

  function handleTagClick(tag) {
    setKeywords((currentKeywords) => addKeyword(currentKeywords, tag));
  }
  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="mb-8 text-center text-6xl font-semibold text-sky-500">
        เที่ยวไหนดี
      </h1>
      <SearchBar keywords={keywords} onKeywordsChange={setKeywords} />
      {isLoading && (
        <p className="mt-8 text-center text-gray-500">โหลดข้อมูล...</p>
      )}
      {errorMessage && (
        <p className="mt-8 text-center text-red-500">{errorMessage}</p>
      )}
      {isEmpty && (
        <p className="mt-8 text-center text-gray-500">ไม่พบทริปที่ค้นหา</p>
      )}

      <section className="mt-12 flex flex-col gap-12">
        {trips.map((trip) => (
          <TripCard key={trip.eid} trip={trip} onTagClick={handleTagClick} />
        ))}
      </section>
    </main>
  );
}

export default App;
