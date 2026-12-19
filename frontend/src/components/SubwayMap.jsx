import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { stations, connections } from "./subwayMapData";

export const LINE_LEGEND = [
  ["Line 1", "#0052A4"], ["Line 2", "#00A84D"],
  ["Line 3", "#EF7C1C"], ["Line 4", "#00A5DE"],
  ["Line 5", "#996CAC"], ["Line 6", "#CD7C2F"],
  ["Line 7", "#747F00"], ["Line 8", "#E6186C"],
  ["Line 9", "#BDB092"], ["Shinbundang", "#D31145"],
  ["Suin-Bundang", "#F5A200"], ["Gyeongui-Jungang", "#77C4A3"],
];

const MIN_SCALE = 0.02;
const MAX_SCALE = 4;
const INACTIVE = "#d4d5df";
const MAP_BACKGROUND = "#fafbfe";
const stationByName = new Map(stations.map((s) => [s.name, s]));

const edges = connections.flatMap((connection, index) => {
  const from = stationByName.get(connection.from);
  const to = stationByName.get(connection.to);
  if (!from || !to) return [];
  const coordinates = [from, ...(connection.bends || []), to];
  return [{
    ...connection,
    key: `${connection.from}-${connection.to}-${connection.color}-${index}`,
    coordinates,
    points: coordinates.map(({ x, y }) => `${x},${y}`).join(" "),
  }];
});

function stationBounds(s) {
  const lines = s.labelLines || [s.name];
  // Extra room for station text and hover rings.
  const halfWidth = Math.max(30, ...lines.map((line) => line.length * 7.2));
  const labelY = s.labelY ?? s.y + 45;
  return [
    { x: s.x - halfWidth, y: Math.min(s.y - 35, labelY - 25) },
    { x: s.x + halfWidth, y: Math.max(s.y + 35, labelY + (lines.length - 1) * 26 + 7) },
  ];
}

function boundsOf(points) {
  return {
    minX: Math.min(...points.map((p) => p.x)),
    maxX: Math.max(...points.map((p) => p.x)),
    minY: Math.min(...points.map((p) => p.y)),
    maxY: Math.max(...points.map((p) => p.y)),
  };
}

const allPoints = [...stations.flatMap(stationBounds), ...edges.flatMap((edge) => edge.coordinates)];
const bounds = boundsOf(allPoints);
const MAP = {
  x: Math.min(-300, bounds.minX - 60),
  y: Math.min(0, bounds.minY - 60),
};
MAP.width = Math.max(6200, bounds.maxX - MAP.x + 80);
MAP.height = Math.max(1650, bounds.maxY - MAP.y + 80);

const fullBounds = {
  minX: MAP.x, minY: MAP.y,
  maxX: MAP.x + MAP.width, maxY: MAP.y + MAP.height,
};

const pairKey = (a, b) => JSON.stringify([a, b].sort());

function SubwayMap({ route, start, end, setStart, setEnd, topOverlayRef, bottomOverlayRef }) {
  const [hoveredStation, setHoveredStation] = useState(null);
  const viewportRef = useRef(null);
  const transformRef = useRef(null);
  const currentTransform = useRef({ scale: 0.2, positionX: 0, positionY: 0 });
  const [ready, setReady] = useState(false);
  const [viewportSize, setViewportSize] = useState({ width: 0, height: 0, top: 0, bottom: 0, left: 0 });
  const viewMode = useRef("detail");
  const previousRoute = useRef(null);

  const routeStations = useMemo(
    () => Array.isArray(route?.route) ? route.route : [],
    [route]
  );
  const activeStations = useMemo(() => new Set(routeStations), [routeStations]);
  const activePairs = useMemo(() => new Set(
    routeStations.slice(1).map((station, i) => pairKey(routeStations[i], station))
  ), [routeStations]);

  // Existing backend provides station names, not edge-level line IDs.
  // Parallel edges are intentionally left for the routing-accuracy step.
  const isActiveEdge = (edge) => activePairs.has(pairKey(edge.from, edge.to));

  const routeBounds = useMemo(() => {
    const points = [
      ...stations.filter((s) => activeStations.has(s.name)).flatMap(stationBounds),
      ...edges.filter((edge) => activePairs.has(pairKey(edge.from, edge.to)))
        .flatMap((edge) => edge.coordinates),
    ];
    return points.length ? boundsOf(points) : null;
  }, [activeStations, activePairs]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const measure = () => {
      const width = viewport.clientWidth;
      const height = viewport.clientHeight;
      const viewportRect = viewport.getBoundingClientRect();
      const topRect = topOverlayRef.current?.getBoundingClientRect();
      const bottomRect = bottomOverlayRef.current?.getBoundingClientRect();
      const mobile = width <= 700;
      const top = mobile && topRect ? Math.max(0, topRect.bottom - viewportRect.top + 12) : 0;
      const bottom = mobile && bottomRect?.height ? Math.max(0, viewportRect.bottom - bottomRect.top + 12) : 12;
      const left = !mobile && topRect
        ? topRect.right - viewportRect.left + 24 : 0;
      const next = { width, height, top, bottom, left };
      setViewportSize((prev) => Object.keys(next).every((key) => prev[key] === next[key]) ? prev : next);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    if (topOverlayRef.current) observer.observe(topOverlayRef.current);
    if (bottomOverlayRef.current) observer.observe(bottomOverlayRef.current);
    return () => observer.disconnect();
  }, [topOverlayRef, bottomOverlayRef]);

  const safeArea = useCallback(() => {
    const { width, height, top, bottom, left } = viewportSize;
    const mobile = width <= 700;
    const margin = mobile ? 12 : 30;
    const right = width - margin;
    const x = Math.min(right - 100, left + margin);
    const y = Math.min(height - 100, top + margin);
    const controlHeight = mobile && width <= 365 ? 108 : 64;
    const bottomY = Math.max(y + 100, height - bottom - controlHeight);
    return {
      width: Math.max(100, right - x),
      height: Math.max(100, bottomY - y),
      centerX: (x + right) / 2,
      centerY: (y + Math.min(height, bottomY)) / 2,
    };
  }, [viewportSize]);

  const fitBounds = useCallback((target, duration = 300) => {
    if (!viewportSize.width || !viewportSize.height || !transformRef.current) return;
    const area = safeArea();
    const padding = viewportSize.width <= 700 ? 14 : 24;
    const scale = Math.max(MIN_SCALE, Math.min(MAX_SCALE,
      (area.width - padding * 2) / Math.max(1, target.maxX - target.minX),
      (area.height - padding * 2) / Math.max(1, target.maxY - target.minY)
    ));
    const centerX = (target.minX + target.maxX) / 2 - MAP.x;
    const centerY = (target.minY + target.maxY) / 2 - MAP.y;
    transformRef.current.setTransform(
      area.centerX - centerX * scale,
      area.centerY - centerY * scale,
      scale,
      duration
    );
  }, [viewportSize, safeArea]);

  const focusDowntown = useCallback((duration = 0) => {
    if (!viewportSize.width || !viewportSize.height || !transformRef.current) return;
    // Start close enough to read station names, rather than shrinking the entire network.
    const center = stationByName.get("City Hall") || stationByName.get("Seoul Station") ||
      stations[Math.floor(stations.length / 2)];
    if (!center) return;
    const scale = viewportSize.width <= 700 ? 0.72 : 0.55;
    const area = safeArea();
    transformRef.current.setTransform(
      area.centerX - (center.x - MAP.x) * scale,
      area.centerY - (center.y - MAP.y) * scale,
      scale, duration
    );
  }, [viewportSize, safeArea]);

  useEffect(() => {
    if (!ready || !viewportSize.width) return;
    if (previousRoute.current !== route) {
      previousRoute.current = route;
      viewMode.current = routeBounds ? "route" : "manual";
    }
    const frame = requestAnimationFrame(() => {
      if (viewMode.current === "route" && routeBounds) fitBounds(routeBounds, 0);
      else if (viewMode.current === "overview") fitBounds(fullBounds, 0);
      else if (viewMode.current === "detail") focusDowntown(0);
    });
    return () => cancelAnimationFrame(frame);
  }, [ready, route, routeBounds, viewportSize, fitBounds, focusDowntown]);

  function zoomBy(factor) {
    viewMode.current = "manual";
    const { scale, positionX, positionY } = currentTransform.current;
    const nextScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, scale * factor));
    const ratio = nextScale / scale;
    const { centerX, centerY } = safeArea();
    transformRef.current?.setTransform(
      centerX - (centerX - positionX) * ratio,
      centerY - (centerY - positionY) * ratio,
      nextScale,
      180
    );
  }

  function handleStationClick(name) {
    if (!start) setStart(name);
    else if (!end) setEnd(name);
    else {
      setStart(name);
      setEnd("");
    }
  }

  function renderEdge(edge, active) {
    return (
      <g key={edge.key}>
        {edge.bridge && <polyline points={edge.points} fill="none" stroke={MAP_BACKGROUND} strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />}
        <polyline
          points={edge.points}
          fill="none"
          stroke={active || !routeStations.length ? edge.color : INACTIVE}
          strokeWidth={active ? 17 : 13}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    );
  }

  return (
    <section className="map-section" aria-label="Interactive subway map" style={{ "--mobile-bottom": `${viewportSize.bottom}px` }}>
      <div className="map-viewport" ref={viewportRef}
        onPointerDownCapture={() => { viewMode.current = "manual"; }}
        onWheelCapture={() => { viewMode.current = "manual"; }}>
        <TransformWrapper
          ref={transformRef}
          initialScale={0.2}
          minScale={MIN_SCALE}
          maxScale={MAX_SCALE}
          limitToBounds={false}
          wheel={{ step: 0.025 }}
          doubleClick={{ disabled: true }}
          pinch={{ disabled: false }}
          onInit={() => setReady(true)}
          onTransformed={(_, state) => { currentTransform.current = state; }}
        >
          <TransformComponent
            wrapperStyle={{ width: "100%", height: "100%", touchAction: "none" }}
            contentStyle={{ width: MAP.width, height: MAP.height }}
          >
            <svg
              width={MAP.width}
              height={MAP.height}
              viewBox={`${MAP.x} ${MAP.y} ${MAP.width} ${MAP.height}`}
              style={{ background: "transparent" }}
              aria-label="Seoul subway schematic"
            >
              {edges.filter((edge) => !isActiveEdge(edge)).map((edge) => renderEdge(edge, false))}
              {edges.filter(isActiveEdge).map((edge) => renderEdge(edge, true))}

              {stations.map((station) => {
                const hovered = hoveredStation === station.name;
                const selected = station.name === start || station.name === end;
                const emphasized = !routeStations.length || activeStations.has(station.name) || selected;
                const colors = station.transfer && station.lineColors?.length
                  ? station.lineColors.map((color) => emphasized ? color : INACTIVE)
                  : [emphasized ? station.color : INACTIVE];
                const baseRadius = colors.length > 1 ? 11 + (colors.length - 1) * 7 : 14;
                const bonus = hovered ? 5 : 0;
                return (
                  <g key={station.name}
                    onMouseEnter={() => setHoveredStation(station.name)}
                    onMouseLeave={() => setHoveredStation(null)}
                    onClick={() => handleStationClick(station.name)}
                    style={{ cursor: "pointer" }}
                  >
                    <title>{station.name}</title>
                    <circle cx={station.x} cy={station.y} r={Math.max(baseRadius + 14, 30)} fill="transparent" />
                    {selected && <circle cx={station.x} cy={station.y} r={baseRadius + bonus + 9} fill="none" stroke={station.name === start ? "#6755d8" : "#149473"} strokeWidth="5" />}
                    {colors.map((color, index) => (
                      <circle
                        key={`${color}-${index}`}
                        cx={station.x}
                        cy={station.y}
                        r={baseRadius - index * 7 + bonus}
                        fill="white"
                        stroke={color}
                        strokeWidth={colors.length === 1 ? 6 : 5}
                      />
                    ))}
                    <text x={station.x} y={station.labelY ?? station.y + 45}
                      fontSize="22" fontWeight={selected || activeStations.has(station.name) ? 650 : 500} textAnchor="middle" fill={emphasized ? "#25263d" : "#85889a"}
                      style={{ userSelect: "none" }}
                    >
                      {(station.labelLines || [station.name]).map((line, index) => (
                        <tspan key={index} x={station.x} dy={index === 0 ? 0 : 26}>{line}</tspan>
                      ))}
                    </text>
                  </g>
                );
              })}
            </svg>
          </TransformComponent>
        </TransformWrapper>
      </div>

      <div className="map-controls">
        <div className="map-toolbar" aria-label="Map controls">
          <button type="button" className="zoom-button" aria-label="Zoom in" onClick={() => zoomBy(1.25)}>+</button>
          <button type="button" className="zoom-button" aria-label="Zoom out" onClick={() => zoomBy(1 / 1.25)}>−</button>
          <button type="button" onClick={() => { viewMode.current = "overview"; fitBounds(fullBounds); }}>Full map</button>
          {/* <button type="button" onClick={() => { viewMode.current = "detail"; focusDowntown(300); }} title="Return to central Seoul">Center</button> */}
          {routeBounds && <button type="button" onClick={() => { viewMode.current = "route"; fitBounds(routeBounds); }}>Focus route</button>}
        </div>
        <details className="map-legend">
          <summary>Lines</summary>
          <div className="legend-items">
            {LINE_LEGEND.map(([name, color]) => (
              <span key={name} className="legend-item">
                <span className="legend-swatch" style={{ background: color }} />
                {name}
              </span>
            ))}
          </div>
        </details>
      </div>
      <div className="map-attribution">Schematic map · Not live transit data</div>
    </section>
  );
}

export default SubwayMap;
