import { useState, useEffect } from "react";
import { fetchTrips } from "../service/tripApi";

export function useTrips(keywords) {
  const [trips, setTrips] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let isIgnored = false;

    async function loadTrips() {
      setIsLoading(true);
      setErrorMessage("");

      try {
        const data = await fetchTrips(keywords);
        if (!isIgnored) {
          setTrips(data);
        }
      } catch (error) {
        if (!isIgnored) {
          setTrips([]);
          setErrorMessage("โหลดข้อมูลไม่สำเร็จ กรุณาลองใหม่อีกครั้ง");
        }
      } finally {
        if (!isIgnored) {
          setIsLoading(false);
        }
      }
    }

    loadTrips();
    return () => {
      isIgnored = true;
    };
  }, [keywords]);

  return { trips, isLoading, errorMessage };
}
