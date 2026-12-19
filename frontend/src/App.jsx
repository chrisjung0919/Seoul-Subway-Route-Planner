import { useEffect, useRef, useState } from "react";
import axios from "axios";
import "./App.css";
import SubwayMap, { LINE_LEGEND } from "./components/SubwayMap";

// Local development uses Vite's proxy; deployment can supply a backend URL.
const API = (import.meta.env.VITE_API_URL || "/api").replace(/\/$/, "");

function Icon({ name, size = 22 }) {
  const paths = {
    train: <><rect x="5" y="3" width="14" height="15" rx="4"/><path d="M5 11h14M12 3v8M8 21l2-3m6 3-2-3"/><path d="M9 15h.01M15 15h.01"/></>,
    pin: <><path d="M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    origin: <><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3" fill="currentColor" stroke="none"/></>,
    swap: <><path d="M7 20V4m-4 4 4-4 4 4M17 4v16m-4-4 4 4 4-4"/></>,
    arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    wallet: <><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M15 10h6v4h-6z"/></>,
    stops: <><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M6 9v5a4 4 0 0 0 4 4h5"/></>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
    chevron: <path d="m6 9 6 6 6-6"/>,
    search: <><circle cx="10.8" cy="10.8" r="6.5"/><path d="m16 16 4 4"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

const lineColors = Object.fromEntries(LINE_LEGEND);

function StationInput({ label, value, onChange, stations, kind }) {
  const [open, setOpen] = useState(false);
  const suggestions = value.trim()
    ? stations.filter((station) =>
        station.toLowerCase().includes(value.trim().toLowerCase())
      ).slice(0, 8)
    : [];

  return (
    <div className={`station-field station-field--${kind}`} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <span className="station-icon"><Icon name={kind === "from" ? "origin" : "pin"} /></span>
      <label>
        <span>{label}</span>
        <input
          type="text"
          value={value}
          placeholder={label === "Current station" ? "e.g. Seoul Station" : "e.g. Gangnam"}
          autoComplete="off"
          onFocus={() => setOpen(true)}
          onChange={(event) => {
            onChange(event.target.value);
            setOpen(true);
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") setOpen(false);
          }}
        />
      </label>
      {value && <button className="clear-station" type="button" aria-label={`Clear ${label.toLowerCase()}`} onClick={() => { onChange(""); setOpen(false); }}><Icon name="close" size={16} /></button>}
      {open && suggestions.length > 0 && (
        <div className="suggestions">
          {suggestions.map((station) => (
            <button
              type="button"
              key={station}
              onPointerDown={(event) => event.preventDefault()}
              onClick={() => {
                onChange(station);
                setOpen(false);
              }}
            >
              <Icon name="train" size={18} /> {station}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function App() {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [route, setRoute] = useState(null);
  const [stations, setStations] = useState([]);
  const [loadingStations, setLoadingStations] = useState(true);
  const [loading, setLoading] = useState(false);
  const [stationError, setStationError] = useState("");
  const [error, setError] = useState("");
  const requestId = useRef(0);
  const [searchOpen, setSearchOpen] = useState(true);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const topOverlayRef = useRef(null);
  const bottomOverlayRef = useRef(null);

  useEffect(() => {
    let active = true;
    axios.get(`${API}/stations`)
      .then(({ data }) => {
        if (!Array.isArray(data) || data.some((station) => typeof station !== "string")) {
          throw new Error("Unexpected station response");
        }
        if (active) setStations([...new Set(data)]);
      })
      .catch(() => {
        if (active) setStationError("Could not load stations. Check that FastAPI is running, then refresh.");
      })
      .finally(() => {
        if (active) setLoadingStations(false);
      });
    return () => { active = false; };
  }, []);

  function clearRoute() {
    requestId.current += 1;
    setRoute(null);
    setDetailsOpen(false);
    setError("");
    setLoading(false);
  }

  function changeStart(value) {
    clearRoute();
    setStart(value);
  }

  function changeEnd(value) {
    clearRoute();
    setEnd(value);
  }

  function chooseStartOnMap(value) {
    changeStart(value);
    setSearchOpen(true);
  }

  function chooseEndOnMap(value) {
    changeEnd(value);
    setSearchOpen(true);
  }

  function swapStations() {
    clearRoute();
    setStart(end);
    setEnd(start);
  }

  async function findRoute(event) {
    event.preventDefault();
    const from = stations.find((s) => s.toLowerCase() === start.trim().toLowerCase());
    const to = stations.find((s) => s.toLowerCase() === end.trim().toLowerCase());
    if (!from || !to) {
      setError("Please select two valid stations.");
      return;
    }
    if (from === to) {
      setError("Choose a different destination.");
      return;
    }

    const id = ++requestId.current;
    setStart(from);
    setEnd(to);
    setLoading(true);
    setError("");
    setRoute(null);
    try {
      const { data } = await axios.get(`${API}/route`, {
        params: { start: from, end: to },
      });
      if (id !== requestId.current) return;
      if (!Array.isArray(data?.route) || data.route.length === 0) {
        setError(typeof data?.error === "string" ? data.error : "No route found.");
        return;
      }
      setDetailsOpen(true);
      setSearchOpen(false);
      setRoute(data);
    } catch {
      if (id === requestId.current) setError("Could not find route. Check your backend and try again.");
    } finally {
      if (id === requestId.current) setLoading(false);
    }
  }

  const routeLines = typeof route?.line === "string"
    ? route.line.split(/\s*(?:→|->)\s*/).filter(Boolean)
    : Array.isArray(route?.lines) ? route.lines.filter((line) => typeof line === "string") : [];
  const status = loadingStations ? "Connecting…" : stationError ? "API unavailable" : "Ready to plan";

  return (
    <main className="planner">
      <SubwayMap route={route} start={start} end={end} setStart={chooseStartOnMap} setEnd={chooseEndOnMap}
        topOverlayRef={topOverlayRef} bottomOverlayRef={bottomOverlayRef} />
      <div className="top-overlay" ref={topOverlayRef}>
      <header className="planner-header">
        <div className="brand">
          <span className="brand-icon"><Icon name="train" size={27} /></span>
          <div><h1>Seoul Subway</h1><p>Route planner · 서울 지하철</p></div>
        </div>
        <span className={`app-status ${stationError ? "app-status--error" : loadingStations ? "app-status--loading" : ""}`} role="status">
          <span />{status}
        </span>
      </header>

          <section className={`journey-panel ${searchOpen ? "" : "journey-panel--closed"}`} aria-label="Journey planner">
            <button type="button" className="journey-toggle" aria-expanded={searchOpen} aria-controls="journey-form" onClick={() => { if (!searchOpen) setDetailsOpen(false); setSearchOpen(!searchOpen); }}>
              <span className="journey-title"><Icon name="search" size={20}/><span>{searchOpen ? "Plan your journey" : start || end ? `${start || "Departure"} → ${end || "Destination"}` : "Where to?"}</span></span>
              <span className={`chevron ${searchOpen ? "is-up" : ""}`}><Icon name="chevron" size={20}/></span>
            </button>
            {searchOpen && <form id="journey-form" className="route-search" onSubmit={findRoute}>
              <div className="station-pair">
                <StationInput kind="from" label="Current station" value={start} onChange={changeStart} stations={stations} />
                <button type="button" className="swap-stations" aria-label="Swap current station and destination" title="Swap stations" onClick={swapStations}><Icon name="swap" size={20} /></button>
                <StationInput kind="to" label="Destination" value={end} onChange={changeEnd} stations={stations} />
              </div>
              <button type="submit" className="find-route" disabled={loading || loadingStations || !!stationError}>
                <span>{loading ? "Finding route…" : "Find best route"}</span>
                {loading ? <span className="spinner" aria-hidden="true"/> : <Icon name="arrow" size={20} />}
              </button>
            </form>}
            {(stationError || error) && <p className="route-error" role="alert">{stationError || error}</p>}
          </section>
      </div>

      <div className="bottom-overlay" ref={bottomOverlayRef}>
        {route && (
          <section className={`route-card ${detailsOpen ? "route-card--expanded" : ""}`} aria-label="Route information">
                <button className="route-card-heading route-toggle" type="button"
                  aria-expanded={detailsOpen} aria-controls="route-detail-body" onClick={() => { if (!detailsOpen) setSearchOpen(false); setDetailsOpen(!detailsOpen); }}>
                  <span><span className="route-title">Recommended route</span><span className="route-subtitle">{detailsOpen ? "Hide journey details" : "View journey details"}</span></span>
                  <span className={`route-train chevron ${detailsOpen ? "" : "is-up"}`}><Icon name="chevron" size={22}/></span>
                </button>
                <div aria-live="polite">
                <div className="route-summary">
                  <div><Icon name="clock" size={19}/><strong>{route.travel_time ?? "—"}{route.travel_time != null && <small> min</small>}</strong><span>Est. time</span></div>
                  <div><Icon name="wallet" size={19}/><strong>{route.fare == null ? "—" : `₩${route.fare.toLocaleString()}`}</strong><span>Est. fare</span></div>
                  <div><Icon name="stops" size={19}/><strong>{Math.max(0, route.route.length - 1)}</strong><span>Stops</span></div>
                </div>
                </div>
                {detailsOpen && <div id="route-detail-body" className="route-detail-body">
                {routeLines.length > 0 && <div className="route-lines" aria-label="Lines used in order">
                  {routeLines.map((line, index) => {
                    const color = lineColors[line] || lineColors[line.replace(/ Line$/, "").replace(/^Sinbundang$/, "Shinbundang")] || "#7164d9";
                    return <span className="line-step" key={`${line}-${index}`}>
                      {index > 0 && <span className="line-arrow" aria-hidden="true">→</span>}
                      <span className="line-chip"><span style={{background: color}}/>{line}</span>
                    </span>;
                  })}
                </div>}
                <div className="itinerary-heading"><h3>Journey details</h3><span>{route.route.length} stations</span></div>
                <ol className="route-stops">
                  {route.route.map((station, index) => (
                    <li key={`${station}-${index}`} className={index === 0 ? "stop-start" : index === route.route.length - 1 ? "stop-end" : ""}>
                      <span className="stop-dot" aria-hidden="true"/>
                      <div>{index === 0 && <small>Departure</small>}{index === route.route.length - 1 && <small>Arrival</small>}<span>{station}</span></div>
                    </li>
                  ))}
                </ol>
                <p className="estimate-note">Times and fares are estimates based on the included subway network.</p>
                </div>}
          </section>
        )}
      </div>
    </main>
  );
}

export default App;
