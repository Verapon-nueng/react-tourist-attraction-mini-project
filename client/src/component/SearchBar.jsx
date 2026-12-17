export function SearchBar({ keywords, onKeywordsChange }) {
    return (
      <div className="mx-auto w-full max-w-xl">
        <label htmlFor="trip-search" className="block text-sm text-gray-600">
          ค้นหาที่เที่ยว
        </label>
        <input
          id="trip-search"
          type="text"
          value={keywords}
          onChange={(event) => onKeywordsChange(event.target.value)}
          placeholder="หาที่เที่ยวแล้วไปกัน..."
          className="w-full border-b border-gray-300 py-2 text-center outline-none focus:border-sky-500"
        />
      </div>
    );
  }