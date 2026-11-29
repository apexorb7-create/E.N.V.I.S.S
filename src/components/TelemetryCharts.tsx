import React, { useState } from "react";
import {
  BiophysicalPoint,
  ChartMetricId,
  EcosystemRegion,
  Language,
} from "../types/enviss";
import { UI_COPY } from "../data/ecosystems";
import { computeRadarProfile } from "../utils/biophysicalModel";

interface TelemetryChartsProps {
  region: EcosystemRegion;
  trajectory: BiophysicalPoint[];
  activeYear: number;
  lang: Language;
}

export const TelemetryCharts: React.FC<TelemetryChartsProps> = ({
  region,
  trajectory,
  activeYear,
  lang,
}) => {
  const copy = UI_COPY[lang];
  const [metric, setMetric] = useState<ChartMetricId>("biomass");
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const metricMeta: Record<
    ChartMetricId,
    { label: string; unit: string; min: number; max: number; decimals: number }
  > = {
    biomass: {
      label: lang === "uz" ? "Biomassa" : "Biomass",
      unit: "kg DM/ha",
      min: 0,
      max: region.id === "zaamin_pasture" ? 2200 : 1300,
      decimals: 0,
    },
    ndvi: { label: "SAVI", unit: "index", min: 0, max: 0.75, decimals: 3 },
    soilMoisture: {
      label: lang === "uz" ? "Namlik" : "Moisture",
      unit: "m³/m³",
      min: 0.05,
      max: 0.4,
      decimals: 3,
    },
    bareSoil: {
      label: lang === "uz" ? "BSI" : "Bare Soil",
      unit: "BSI",
      min: 0,
      max: 0.85,
      decimals: 2,
    },
  };

  const meta = metricMeta[metric];

  const getValue = (pt: BiophysicalPoint, isBau = false) => {
    if (metric === "biomass") return isBau ? pt.bauBiomassKgHa : pt.biomassKgHa;
    if (metric === "ndvi") return isBau ? pt.bauNdvi : pt.ndvi;
    if (metric === "soilMoisture") return isBau ? pt.bauSoilMoisture : pt.soilMoisture;
    return isBau ? pt.bauBareSoilIndex : pt.bareSoilIndex;
  };

  const W = 760;
  const H = 260;
  const PAD_L = 52;
  const PAD_R = 20;
  const PAD_T = 18;
  const PAD_B = 34;
  const plotW = W - PAD_L - PAD_R;
  const plotH = H - PAD_T - PAD_B;

  const toX = (year: number) => PAD_L + ((year - 1990) / 60) * plotW;
  const toY = (val: number) => {
    const norm = (val - meta.min) / (meta.max - meta.min);
    return PAD_T + plotH - Math.min(1, Math.max(0, norm)) * plotH;
  };

  const historicalPts = trajectory.filter((p) => p.year <= 2026);
  const futurePts = trajectory.filter((p) => p.year >= 2026);

  const histPath = historicalPts
    .map((p, i) => `${i === 0 ? "M" : "L"}${toX(p.year).toFixed(1)},${toY(getValue(p)).toFixed(1)}`)
    .join(" ");

  const activeFuturePath = futurePts
    .map((p, i) => `${i === 0 ? "M" : "L"}${toX(p.year).toFixed(1)},${toY(getValue(p)).toFixed(1)}`)
    .join(" ");

  const bauFuturePath = futurePts
    .map((p, i) => `${i === 0 ? "M" : "L"}${toX(p.year).toFixed(1)},${toY(getValue(p, true)).toFixed(1)}`)
    .join(" ");

  const upperBand = futurePts
    .map((p) => {
      const v = getValue(p);
      const delta = v * (p.uncertainty / 100);
      return `${toX(p.year).toFixed(1)},${toY(v + delta).toFixed(1)}`;
    })
    .join(" ");
  const lowerBand = [...futurePts]
    .reverse()
    .map((p) => {
      const v = getValue(p);
      const delta = v * (p.uncertainty / 100);
      return `${toX(p.year).toFixed(1)},${toY(v - delta).toFixed(1)}`;
    })
    .join(" ");
  const uncertaintyPolygon = `${upperBand} ${lowerBand}`;

  const hoveredPoint = hoverIdx !== null ? trajectory[hoverIdx] : null;

  const pt1995 = trajectory.find((p) => p.year === 1995) ?? trajectory[0];
  const pt2026 = trajectory.find((p) => p.year === 2026) ?? trajectory[36];
  const pt2050 = trajectory[trajectory.length - 1];

  const radar1995 = computeRadarProfile(pt1995);
  const radar2026 = computeRadarProfile(pt2026);
  const radar2050 = computeRadarProfile(pt2050);

  const radarLabels: Record<string, string> =
    lang === "uz"
      ? {
          veg: "SAVI",
          biomass: "BIOMASSA",
          water: "NAMLIK",
          cover: "QOPALAM",
          thermal: "HARORAT",
          resilience: "BARQARORLIK",
        }
      : {
          veg: "SAVI",
          biomass: "BIOMASS",
          water: "MOISTURE",
          cover: "SOIL COVER",
          thermal: "THERMAL",
          resilience: "RESILIENCE",
        };

  const radarPointsString = (items: { value: number }[], cx: number, cy: number, r: number) =>
    items
      .map((item, idx) => {
        const angle = (Math.PI * 2 * idx) / items.length - Math.PI / 2;
        const dist = (item.value / 100) * r;
        return `${(cx + Math.cos(angle) * dist).toFixed(1)},${(cy + Math.sin(angle) * dist).toFixed(1)}`;
      })
      .join(" ");

  return (
    <section id="historical" className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8 border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] rounded-lg p-5 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
              <div>
                <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                  {copy.trajectoryTitle}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
                  {copy.trajectorySubtitle}
                </p>
              </div>
              <div className="flex items-center gap-1 p-0.5 bg-slate-100 dark:bg-slate-800 rounded-md">
                {(Object.keys(metricMeta) as ChartMetricId[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMetric(m)}
                    className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                      metric === m
                        ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
                    }`}
                  >
                    {metricMeta[m].label}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative">
              <svg
                viewBox={`0 0 ${W} ${H}`}
                className="w-full h-auto overflow-visible"
                onMouseLeave={() => setHoverIdx(null)}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const relX = ((e.clientX - rect.left) / rect.width) * W;
                  const yearEst = Math.round(1990 + ((relX - PAD_L) / plotW) * 60);
                  const clampedIdx = Math.min(
                    trajectory.length - 1,
                    Math.max(0, yearEst - 1990)
                  );
                  setHoverIdx(clampedIdx);
                }}
              >
                {[0, 0.25, 0.5, 0.75, 1].map((t) => {
                  const val = meta.min + (meta.max - meta.min) * t;
                  const y = toY(val);
                  return (
                    <g key={t}>
                      <line
                        x1={PAD_L}
                        y1={y}
                        x2={W - PAD_R}
                        y2={y}
                        stroke="currentColor"
                        className="text-slate-200 dark:text-slate-800"
                        strokeWidth="1"
                      />
                      <text
                        x={PAD_L - 8}
                        y={y + 4}
                        textAnchor="end"
                        className="fill-slate-400 font-mono text-[10px]"
                      >
                        {val.toFixed(meta.decimals === 0 ? 0 : 2)}
                      </text>
                    </g>
                  );
                })}

                {[1990, 2000, 2010, 2020, 2026, 2035, 2050].map((yr) => {
                  const x = toX(yr);
                  return (
                    <g key={yr}>
                      <line
                        x1={x}
                        y1={PAD_T}
                        x2={x}
                        y2={H - PAD_B}
                        stroke="currentColor"
                        className={
                          yr === 2026
                            ? "text-slate-400/60 dark:text-slate-600"
                            : "text-slate-100 dark:text-slate-800/50"
                        }
                        strokeDasharray={yr === 2026 ? "3 3" : undefined}
                        strokeWidth="1"
                      />
                      <text
                        x={x}
                        y={H - 12}
                        textAnchor="middle"
                        className="fill-slate-500 dark:fill-slate-400 font-mono text-[10px]"
                      >
                        {yr}
                      </text>
                    </g>
                  );
                })}

                <polygon points={uncertaintyPolygon} fill="rgba(8, 145, 178, 0.14)" />
                <path d={bauFuturePath} fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 4" />
                <path
                  d={histPath}
                  fill="none"
                  stroke="#0f172a"
                  className="dark:stroke-slate-200"
                  strokeWidth="2.2"
                />
                <path d={activeFuturePath} fill="none" stroke="#0891b2" strokeWidth="2.5" />
                <line x1={toX(activeYear)} y1={PAD_T} x2={toX(activeYear)} y2={H - PAD_B} stroke="#059669" strokeWidth="1.5" />

                {hoveredPoint && (
                  <g>
                    <line
                      x1={toX(hoveredPoint.year)}
                      y1={PAD_T}
                      x2={toX(hoveredPoint.year)}
                      y2={H - PAD_B}
                      stroke="#0891b2"
                      strokeWidth="1"
                      strokeDasharray="2 2"
                    />
                    <circle
                      cx={toX(hoveredPoint.year)}
                      cy={toY(getValue(hoveredPoint))}
                      r="4"
                      fill="#0891b2"
                      stroke="#ffffff"
                      strokeWidth="1.5"
                    />
                  </g>
                )}
              </svg>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 mt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div className="flex flex-wrap items-center gap-5 text-slate-600 dark:text-slate-400">
              <span className="flex items-center gap-2">
                <span className="w-4 h-0.5 bg-slate-900 dark:bg-slate-200 inline-block" />
                {copy.historicalLegend}
              </span>
              <span className="flex items-center gap-2">
                <span className="w-4 h-0.5 bg-cyan-600 inline-block" />
                {copy.activeLegend}
              </span>
              <span className="flex items-center gap-2">
                <span className="w-4 h-0.5 border-t-2 border-dashed border-slate-400 inline-block" />
                {copy.bauLegend}
              </span>
            </div>

            {hoveredPoint ? (
              <div className="font-mono text-xs text-slate-800 dark:text-slate-200">
                {hoveredPoint.year}:{" "}
                <span className="font-semibold text-cyan-700 dark:text-cyan-400">
                  {getValue(hoveredPoint).toFixed(meta.decimals)} {meta.unit}
                </span>
                {hoveredPoint.year > 2026 && (
                  <span className="text-slate-500 ml-2">
                    ({copy.bauLegend}: {getValue(hoveredPoint, true).toFixed(meta.decimals)})
                  </span>
                )}
              </div>
            ) : (
              <div className="font-mono text-xs text-slate-500">
                {activeYear}: {getValue(trajectory[activeYear - 1990]).toFixed(meta.decimals)}{" "}
                {meta.unit}
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-4 border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] rounded-lg p-5 flex flex-col justify-between">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
              {copy.radarTitle}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              1995 · 2026 · 2050
            </p>
          </div>

          <div className="my-2 flex justify-center">
            <svg viewBox="0 0 260 230" className="w-full max-w-[260px] h-auto">
              {[0.25, 0.5, 0.75, 1].map((lvl) => (
                <polygon
                  key={lvl}
                  points={radar1995
                    .map((_, idx) => {
                      const angle = (Math.PI * 2 * idx) / 6 - Math.PI / 2;
                      const dist = lvl * 78;
                      return `${(130 + Math.cos(angle) * dist).toFixed(1)},${(
                        115 +
                        Math.sin(angle) * dist
                      ).toFixed(1)}`;
                    })
                    .join(" ")}
                  fill="none"
                  stroke="currentColor"
                  className="text-slate-200 dark:text-slate-800"
                  strokeWidth="1"
                />
              ))}

              {radar1995.map((item, idx) => {
                const angle = (Math.PI * 2 * idx) / 6 - Math.PI / 2;
                const x2 = 130 + Math.cos(angle) * 78;
                const y2 = 115 + Math.sin(angle) * 78;
                const lx = 130 + Math.cos(angle) * 97;
                const ly = 115 + Math.sin(angle) * 94;
                return (
                  <g key={item.labelKey}>
                    <line
                      x1={130}
                      y1={115}
                      x2={x2}
                      y2={y2}
                      stroke="currentColor"
                      className="text-slate-200 dark:text-slate-800"
                      strokeWidth="1"
                    />
                    <text
                      x={lx}
                      y={ly + 3}
                      textAnchor="middle"
                      className="fill-slate-500 dark:fill-slate-400 font-mono text-[8.5px]"
                    >
                      {radarLabels[item.labelKey]}
                    </text>
                  </g>
                );
              })}

              <polygon
                points={radarPointsString(radar1995, 130, 115, 78)}
                fill="rgba(148, 163, 184, 0.14)"
                stroke="#94a3b8"
                strokeWidth="1.3"
                strokeDasharray="3 2"
              />
              <polygon
                points={radarPointsString(radar2026, 130, 115, 78)}
                fill="rgba(217, 119, 6, 0.14)"
                stroke="#d97706"
                strokeWidth="1.6"
              />
              <polygon
                points={radarPointsString(radar2050, 130, 115, 78)}
                fill="rgba(8, 145, 178, 0.22)"
                stroke="#0891b2"
                strokeWidth="2"
              />
            </svg>
          </div>

          <div className="flex items-center justify-center gap-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 font-mono">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 border border-slate-400 border-dashed inline-block" />
              1995
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-amber-600/70 inline-block" />
              2026
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-cyan-600 inline-block" />
              2050
            </span>
          </div>
        </div>
      </div>

      {/* Historical Degradation Drivers + Satellite-to-Ground Model Validation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] rounded-lg p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
            <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              {copy.driversTitle}
            </h3>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
              {region.sensors}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-slate-800">
            {region.drivers.map((drv, idx) => (
              <div
                key={drv.period}
                className={`py-3 md:py-0 ${idx === 0 ? "md:pr-5" : "md:pl-5"}`}
              >
                <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                  <span className="text-slate-500 dark:text-slate-400">{drv.period}</span>
                  <span
                    className={
                      drv.severity === "critical"
                        ? "text-rose-600 dark:text-rose-400"
                        : drv.severity === "elevated"
                        ? "text-amber-600 dark:text-amber-400"
                        : "text-cyan-700 dark:text-cyan-400"
                    }
                  >
                    {drv.severity === "critical"
                      ? "▲ " + (lang === "uz" ? "Yuqori xavf" : "Critical")
                      : drv.severity === "elevated"
                      ? "● " + (lang === "uz" ? "O'sib boruvchi" : "Elevated")
                      : "● " + (lang === "uz" ? "O'rtacha" : "Moderate")}
                  </span>
                </div>
                <h4 className="font-medium text-sm text-slate-900 dark:text-slate-100">
                  {lang === "uz" ? drv.titleUz : drv.titleEn}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                  {lang === "uz" ? drv.detailUz : drv.detailEn}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Model Validation Benchmark Card */}
        <div className="lg:col-span-5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] rounded-lg p-5 flex flex-col justify-between">
          <div>
            <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              {copy.validationTitle}
            </h3>
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1">
              {region.validation.referenceSource}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 my-4 py-3 border-y border-slate-100 dark:border-slate-800">
            <div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                Biomass R²
              </div>
              <div className="font-mono text-xl font-semibold text-slate-900 dark:text-white mt-0.5">
                {region.validation.rSquared.toFixed(2)}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                RMSE
              </div>
              <div className="font-mono text-xl font-semibold text-slate-900 dark:text-white mt-0.5">
                {region.validation.rmseKgHa}
                <span className="text-[10px] text-slate-400 ml-1">kg/ha</span>
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                Class F1
              </div>
              <div className="font-mono text-xl font-semibold text-emerald-700 dark:text-emerald-400 mt-0.5">
                {region.validation.f1Score.toFixed(2)}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs font-mono text-slate-600 dark:text-slate-400">
            <span>
              {lang === "uz" ? "Dala nuqtalari" : "Calibration plots"}: n ={" "}
              {region.validation.groundPlots}
            </span>
            <span>SAVI + Sentinel-1 SAR</span>
          </div>
        </div>
      </div>
    </section>
  );
};
