const API_URL = "http://localhost:4001/trips";

export async function fetchTrips(keywords) {
  const cleanKeywords = keywords.trim();
  const encodedKeywords = encodeURIComponent(cleanKeywords);

  const response = await fetch(`${API_URL}?keywords=${encodedKeywords}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch trips: ${response.status}`);
  }

  const result = await response.json();
  return result.data;
}
