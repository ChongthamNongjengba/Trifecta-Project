import { useEffect, useRef, useState } from "react";
import useDebounce from "../hooks/useDebounce";
import { Search } from "lucide-react";

const PAGE_SIZE = 10;

export default function FoodSearch() {
  const [query, setQuery] = useState("");
  const debounced = useDebounce(query, 500);
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [retryKey, setRetryKey] = useState(0);
  const sentinel = useRef(null);

  useEffect(() => {
    if (!debounced.trim()) {
      setItems([]);
      return;
    }
    const ctrl = new AbortController();
    (async () => {
      setLoading(true);
      setError("");
      try {
        const url =
          `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(debounced)}` +
          `&search_simple=1&action=process&json=1&page_size=${PAGE_SIZE}&page=${page}` +
          `&fields=product_name,brands,nutriments`;
        const res = await fetch(url, { signal: ctrl.signal });
        if (!res.ok) throw new Error("The food database is not responding");
        const data = await res.json();
        const products = (data.products || []).filter((p) => p.product_name);
        setItems((prev) => (page === 1 ? products : [...prev, ...products]));
        setHasMore((data.products || []).length === PAGE_SIZE);
      } catch (e) {
        if (e.name !== "AbortError") setError(e.message);
      } finally {
        setLoading(false);
      }
    })();
    return () => ctrl.abort();
  }, [debounced, page, retryKey]);

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && hasMore && !loading && !error) setPage((p) => p + 1);
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, [hasMore, loading, error, items.length]);

  return (
    <div className="food-search bg-white rounded-xl p-5
                border border-solid border-gray-200">

  <h2 className="flex items-center gap-2 text-xl mt-0">
    <Search size={23} className="text-green-700" />
    Food Lookup
  </h2>
      <p>Search any food or packaged product to see nutrition per 100 g.</p>
      <input
        type="text"
        placeholder="Try: oats, paneer, peanut butter..."
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setPage(1);
          setHasMore(true);
        }}
      />

      <div className="food-list">
        {items.map((p, i) => (
          <div key={i} className="food-item">
            <strong>{p.product_name}</strong>
            <small>{p.brands || "Unknown brand"}</small>
            <div className="food-stats">
              <span>{Math.round(p.nutriments?.["energy-kcal_100g"] ?? 0)} kcal</span>
              <span>Protein {Number(p.nutriments?.proteins_100g ?? 0).toFixed(1)} g</span>
              <span>Sugar {Number(p.nutriments?.sugars_100g ?? 0).toFixed(1)} g</span>
            </div>
          </div>
        ))}
      </div>

      {loading && <p>Loading...</p>}
      {error && (
        <div className="error-box">
          <span>{error}</span>
          <button onClick={() => setRetryKey(retryKey + 1)}>Retry</button>
        </div>
      )}
      {!loading && !error && debounced.trim() && items.length === 0 && <p className="empty">No results found.</p>}
      {items.length > 0 && <div ref={sentinel} style={{ height: 1 }} />}
    </div>
  );
}
