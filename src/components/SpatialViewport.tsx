import React, { useRef, useState } from "react";
import { Layers, Crosshair, SplitSquareHorizontal, MapPin } from "lucide-react";
import {
  BiophysicalPoint,
  EcosystemRegion,
  Language,
  SpectralLayer,
} from "../types/enviss";
import { ECOSYSTEM_REGIONS, UI_COPY } from "../data/ecosystems";

interface SpatialViewportProps {
  region: EcosystemRegion;
  activeYear: number;
  activePoint: BiophysicalPoint;
  historical1995Point: BiophysicalPoint;
  layer: SpectralLayer;
  onLayerChange: (layer: SpectralLayer) => void;
  onSelectRegion: (regionId: string) => void;
  lang: Language;
}

export const SpatialViewport: React.FC<SpatialViewportProps> = ({
  region,
  activeYear,
  activePoint,
  historical1995Point,
  layer,
  onLayerChange,
  onSelectRegion,
  lang,
}) => {
  const copy = UI_COPY[lang];
  const containerRef = useRef<HTMLDivElement>(null);
  const [imgError, setImgError] = useState<Record<string, boolean>>({});
  const [splitEnabled, setSplitEnabled] = useState(true);
  const [splitPct, setSplitPct] = useState(46);
  const [draggingSplit, setDraggingSplit] = useState(false);
  const [selectedZoneId, setSelectedZoneId] = useState<string | null>(
    region.zones[0]?.id ?? null
  );
  const [probe, setProbe] = useState<{
    xPct: number;
    yPct: number;
    lat: string;
    lon: string;
    ndvi: string;
    biomass: string;
    bsi: string;
  } | null>(null);

  const selectedZone =
    region.zones.find((z) => z.id === selectedZoneId) ?? region.zones[0];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const xPct = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100));

    if (draggingSplit) {
      setSplitPct(Math.min(92, Math.max(8, xPct)));
    }

    const latOffset = (0.5 - yPct / 100) * 1.4;
    const lonOffset = (xPct / 100 - 0.5) * 1.9;
    const spatialWave = Math.sin(xPct * 0.14) * Math.cos(yPct * 0.11) * 0.04;
    const basePoint = splitEnabled && xPct < splitPct ? historical1995Point : activePoint;

    const localNdvi = Math.min(0.88, Math.max(0.04, basePoint.ndvi + spatialWave));
    const localBiomass = Math.max(
      50,
      Math.round(basePoint.biomassKgHa * (localNdvi / Math.max(0.05, basePoint.ndvi)))
    );
    const localBsi = Math.min(0.85, Math.max(0.05, basePoint.bareSoilIndex - spatialWave * 0.9));

    setProbe({
      xPct,
      yPct,
      lat: (region.latCenter + latOffset).toFixed(3),
      lon: (region.lonCenter + lonOffset).toFixed(3),
      ndvi: localNdvi.toFixed(3),
      biomass: `${localBiomass}`,
      bsi: localBsi.toFixed(2),
    });
  };

  const getVisualOverlayStyle = (pt: BiophysicalPoint): React.CSSProperties => {
    if (layer === "optical") {
      const greenShift = (pt.ndvi - 0.22) * 20;
      return {
        filter: `saturate(${1 + greenShift * 0.03}) contrast(1.04)`,
      };
    }
    if (layer === "ndvi") {
      return { filter: "grayscale(75%) contrast(1.25) brightness(0.85)" };
    }
    if (layer === "sar") {
      return { filter: "grayscale(100%) contrast(1.35) brightness(0.78)" };
    }
    return { filter: "grayscale(65%) contrast(1.22) brightness(0.82)" };
  };

  const renderSpectralTint = (pt: BiophysicalPoint) => {
    if (layer === "optical") {
      const vegAlpha = Math.min(0.28, Math.max(0.03, (pt.ndvi - 0.1) * 0.48));
      return (
        <div
          className="absolute inset-0 pointer-events-none transition-colors duration-200"
          style={{
            background: `radial-gradient(circle at 52% 48%, rgba(16, 185, 129, ${vegAlpha}), rgba(15, 23, 42, 0.14))`,
          }}
        />
      );
    }
    if (layer === "ndvi") {
      const greenPct = Math.min(84, Math.max(16, Math.round(pt.ndvi * 125)));
      return (
        <div
          className="absolute inset-0 pointer-events-none mix-blend-color"
          style={{
            background: `linear-gradient(135deg, rgba(16,185,129,0.72) 0%, rgba(6,182,212,0.48) ${greenPct}%, rgba(217,119,6,0.52) 100%)`,
          }}
        />
      );
    }
    if (layer === "sar") {
      const moistAlpha = Math.min(0.75, Math.max(0.22, pt.soilMoisture * 2.2));
      return (
        <div
          className="absolute inset-0 pointer-events-none mix-blend-screen"
          style={{
            background: `radial-gradient(ellipse at 55% 45%, rgba(6, 182, 212, ${moistAlpha}), rgba(15, 23, 42, 0.65))`,
          }}
        />
      );
    }
    // Bare soil / LST
    const heatAlpha = Math.min(
      0.72,
      Math.max(0.2, pt.bareSoilIndex * 0.65 + (pt.surfaceTemp - 20) * 0.014)
    );
    return (
      <div
        className="absolute inset-0 pointer-events-none mix-blend-color"
        style={{
          background: `radial-gradient(circle at 46% 52%, rgba(245, 158, 11, ${heatAlpha}), rgba(220, 38, 38, ${
            heatAlpha * 0.55
          }), rgba(15, 23, 42, 0.4))`,
        }}
      />
    );
  };

  const layersList: { id: SpectralLayer; label: string }[] = [
    { id: "optical", label: copy.layerOptical },
    { id: "ndvi", label: copy.layerNdvi },
    { id: "sar", label: copy.layerSar },
    { id: "salinity", label: copy.layerSalinity },
  ];

  const regionName = lang === "uz" ? region.nameUz : region.nameEn;

  return (
    <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] rounded-lg overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-[#0F1522]">
        <div className="flex items-center gap-2 min-w-0">
          <Layers className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
          <div className="flex items-center gap-1 p-0.5 bg-slate-200/70 dark:bg-slate-800/90 rounded-md overflow-x-auto">
            {layersList.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onLayerChange(item.id)}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  layer === item.id
                    ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSplitEnabled((v) => !v)}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            splitEnabled
              ? "border-cyan-600/40 bg-cyan-50 dark:bg-cyan-950/40 text-cyan-800 dark:text-cyan-300"
              : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900"
          }`}
        >
          <SplitSquareHorizontal className="w-3.5 h-3.5 shrink-0" />
          <span>{copy.splitCompareLabel}</span>
        </button>
      </div>

      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerUp={() => setDraggingSplit(false)}
        onPointerLeave={() => {
          setDraggingSplit(false);
          setProbe(null);
        }}
        className="relative w-full aspect-[16/9] min-h-[340px] max-h-[520px] bg-[#090D16] overflow-hidden select-none cursor-crosshair"
      >
        <div className="absolute inset-0">
          {!imgError[region.id] ? (
            <img
              src={region.satelliteImage}
              alt={`${regionName} Copernicus Sentinel-2 pasture telemetry`}
              referrerPolicy="no-referrer"
              onError={() =>
                setImgError((prev) => ({ ...prev, [region.id]: true }))
              }
              className="w-full h-full object-cover transition-all duration-300"
              style={getVisualOverlayStyle(activePoint)}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-slate-900 via-cyan-950 to-slate-900 flex items-center justify-center">
              <div className="text-center text-slate-300">
                <p className="font-mono text-xs">{region.coordinates}</p>
                <p className="font-display text-lg font-semibold mt-1">{regionName}</p>
              </div>
            </div>
          )}
          {renderSpectralTint(activePoint)}
        </div>

        {splitEnabled && (
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
          >
            {!imgError[region.id] && (
              <img
                src={region.satelliteImage}
                alt={`${regionName} 1995 historical pasture archive`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                style={{
                  ...getVisualOverlayStyle(historical1995Point),
                  filter: `${getVisualOverlayStyle(historical1995Point).filter ?? ""} sepia(12%)`,
                }}
              />
            )}
            {renderSpectralTint(historical1995Point)}
            <div className="absolute top-3 left-3 px-2.5 py-1 bg-slate-950/80 border border-slate-700/80 rounded text-[11px] font-mono text-slate-200 pointer-events-none">
              1995 {lang === "uz" ? "Tarixiy" : "Historical"} · {historical1995Point.biomassKgHa} kg/ha
            </div>
          </div>
        )}

        <div className="absolute top-3 right-3 px-2.5 py-1 bg-slate-950/80 border border-slate-700/80 rounded text-[11px] font-mono text-cyan-300 pointer-events-none">
          {activeYear}{" "}
          {activeYear > 2026
            ? lang === "uz"
              ? "Simulyatsiya"
              : "Simulated"
            : lang === "uz"
            ? "Kuzatuv"
            : "Observed"}{" "}
          · {activePoint.biomassKgHa} kg/ha
        </div>

        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          <line x1="25" y1="0" x2="25" y2="100" stroke="rgba(255,255,255,0.09)" strokeWidth="0.18" />
          <line x1="50" y1="0" x2="50" y2="100" stroke="rgba(255,255,255,0.09)" strokeWidth="0.18" />
          <line x1="75" y1="0" x2="75" y2="100" stroke="rgba(255,255,255,0.09)" strokeWidth="0.18" />
          <line x1="0" y1="33" x2="100" y2="33" stroke="rgba(255,255,255,0.09)" strokeWidth="0.18" />
          <line x1="0" y1="66" x2="100" y2="66" stroke="rgba(255,255,255,0.09)" strokeWidth="0.18" />

          {region.zones.map((zone) => {
            const isSelected = zone.id === selectedZone?.id;
            return (
              <polygon
                key={zone.id}
                points={zone.polygonPoints}
                fill={isSelected ? "rgba(6, 182, 212, 0.18)" : "rgba(255, 255, 255, 0.04)"}
                stroke={isSelected ? "rgba(34, 211, 238, 0.9)" : "rgba(226, 232, 240, 0.45)"}
                strokeWidth={isSelected ? "0.45" : "0.25"}
                strokeDasharray={isSelected ? "none" : "1.2 0.8"}
              />
            );
          })}
        </svg>

        {region.zones.map((zone) => {
          const isSelected = zone.id === selectedZone?.id;
          return (
            <button
              key={zone.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedZoneId(zone.id);
              }}
              style={{ left: `${zone.xPct}%`, top: `${zone.yPct}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-2 py-1 rounded text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                isSelected
                  ? "bg-cyan-950/90 text-cyan-200 border border-cyan-400/70 shadow-sm"
                  : "bg-slate-950/75 text-slate-200 border border-slate-600/60 hover:border-cyan-400/60"
              }`}
            >
              <MapPin className="w-3 h-3 text-cyan-400 shrink-0" />
              <span>{lang === "uz" ? zone.labelUz : zone.labelEn}</span>
            </button>
          );
        })}

        {splitEnabled && (
          <div
            style={{ left: `${splitPct}%` }}
            onPointerDown={(e) => {
              e.stopPropagation();
              setDraggingSplit(true);
            }}
            className="absolute top-0 bottom-0 w-0.5 bg-cyan-400 cursor-ew-resize z-20"
          >
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-9 rounded bg-slate-950/90 border border-cyan-400 flex items-center justify-center text-cyan-300 shadow-md">
              <span className="font-mono text-[10px] leading-none">||</span>
            </div>
          </div>
        )}

        <div
          onClick={(e) => e.stopPropagation()}
          className="hidden sm:block absolute bottom-3 left-3 w-44 bg-slate-950/85 border border-slate-700/80 rounded p-2.5 z-10"
        >
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-1">
            <span>UZB RANGELAND GIS</span>
            <span>{region.areaKm2.toLocaleString()} km²</span>
          </div>
          <svg viewBox="0 0 200 120" className="w-full h-auto">
            <path
              d="M 16,20 L 58,14 L 74,34 L 96,42 L 118,46 L 138,54 L 154,48 L 178,52 L 188,62 L 174,70 L 154,68 L 146,84 L 132,102 L 118,98 L 106,86 L 84,78 L 62,62 L 38,56 L 18,46 Z"
              fill="rgba(30, 41, 59, 0.85)"
              stroke="rgba(148, 163, 184, 0.5)"
              strokeWidth="1.2"
            />
            {ECOSYSTEM_REGIONS.map((r) => {
              const active = r.id === region.id;
              return (
                <g
                  key={r.id}
                  onClick={() => onSelectRegion(r.id)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={r.mapPin.x}
                    cy={r.mapPin.y}
                    r={active ? 5 : 3.2}
                    fill={active ? "#22d3ee" : "#94a3b8"}
                    stroke="#0f172a"
                    strokeWidth="1"
                  />
                </g>
              );
            })}
          </svg>
        </div>

        <div className="absolute bottom-3 right-3 flex flex-col items-end gap-1.5 pointer-events-none z-10">
          {probe && (
            <div className="flex items-center gap-2.5 px-2.5 py-1 bg-slate-950/88 border border-slate-700/80 rounded text-[11px] font-mono text-slate-200">
              <Crosshair className="w-3 h-3 text-cyan-400 shrink-0" />
              <span>
                {probe.lat}°N, {probe.lon}°E
              </span>
              <span className="text-slate-500">·</span>
              <span>SAVI {probe.ndvi}</span>
              <span className="text-slate-500">·</span>
              <span>{probe.biomass} kg/ha</span>
            </div>
          )}
          {selectedZone && (
            <div className="px-2.5 py-1 bg-slate-950/85 border border-slate-700/80 rounded text-[11px] text-slate-300">
              <span className="font-medium text-cyan-300">
                {lang === "uz" ? selectedZone.labelUz : selectedZone.labelEn}
              </span>
              <span className="mx-1.5 text-slate-500">·</span>
              <span className="font-mono text-[10px]">
                {lang === "uz"
                  ? selectedZone.focusMetricUz
                  : selectedZone.focusMetricEn}
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-2 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0F1522] text-xs text-slate-600 dark:text-slate-400">
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span>{region.coordinates}</span>
          <span aria-hidden="true">·</span>
          <span>{lang === "uz" ? region.biomeUz : region.biomeEn}</span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span>
            {layer === "ndvi"
              ? "0.05"
              : layer === "sar"
              ? "0.05 m³/m³"
              : layer === "salinity"
              ? "0.10 BSI"
              : "RGB"}
          </span>
          <div
            className="w-28 h-2 rounded-xs border border-slate-300 dark:border-slate-700"
            style={{
              background:
                layer === "ndvi"
                  ? "linear-gradient(90deg, #d97706 0%, #eab308 40%, #10b981 100%)"
                  : layer === "sar"
                  ? "linear-gradient(90deg, #1e293b 0%, #0284c7 50%, #22d3ee 100%)"
                  : layer === "salinity"
                  ? "linear-gradient(90deg, #0ea5e9 0%, #f59e0b 55%, #dc2626 100%)"
                  : "linear-gradient(90deg, #92714a 0%, #6b8e5a 50%, #0e7490 100%)",
            }}
          />
          <span>
            {layer === "ndvi"
              ? "0.75"
              : layer === "sar"
              ? "0.40 m³/m³"
              : layer === "salinity"
              ? "0.75 BSI"
              : "L2A"}
          </span>
        </div>
      </div>
    </div>
  );
};
