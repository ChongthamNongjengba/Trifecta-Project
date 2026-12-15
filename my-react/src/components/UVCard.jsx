import { useEffect, useState } from "react";
import { Sun } from "lucide-react";

function advice(uv) {
  if (uv < 3) return "Low. SPF is optional today.";
  if (uv < 6) return "Moderate. Wear SPF 30+ outdoors.";
  if (uv < 8) return "High. Wear SPF 30+ and reapply every 2 hours.";
  return "Very high. Wear SPF 50+, a hat, and limit midday sun.";
}

export default function UVCard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [tries, setTries] = useState(0);

  useEffect(() => {
    setLoading(true);
    setError("");
    if (!navigator.geolocation) {
      setError("Location is not supported in this browser.");
      setLoading(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const url =
            `https://api.open-meteo.com/v1/forecast?latitude=${coords.latitude}&longitude=${coords.longitude}` +
            `&daily=uv_index_max&current=temperature_2m&timezone=auto`;
          const res = await fetch(url);
          if (!res.ok) throw new Error("Weather service is not responding");
          const json = await res.json();
          setData({ uv: json.daily.uv_index_max[0], temp: json.current.temperature_2m });
        } catch (e) {
          setError(e.message);
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError("Allow location access to see today's UV index.");
        setLoading(false);
      }
    );
  }, [tries]);

  return (
    <div className="bg-white rounded-xl p-5
                border border-solid border-gray-200">

      <div className="flex items-center gap-2">
        <Sun size={24} className="text-orange-500" />

        <h3 className="text-lg font-semibold m-0">
          Today's UV Index
        </h3>
      </div>
      {loading && <p>Checking the sky...</p>}
      {error && (
        <div className="error-box">
          <span>{error}</span>
          <button onClick={() => setTries(tries + 1)}>Retry</button>
        </div>
      )}
      {data && (
        <>
          <p className="big-number">{data.uv.toFixed(1)}</p>
          <p>{advice(data.uv)}</p>
          <small>Current temperature: {data.temp}°C</small>
        </>
      )}
    </div>
  );
}
