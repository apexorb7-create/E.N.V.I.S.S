import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { Moon, RotateCcw, BookmarkPlus, Play, Sun, Loader2, TvMinimalPlay } from "lucide-react";
import {
  AiSimulationAnalysis,
  ClimateScenarioId,
  InterventionParams,
  Language,
  SavedScenario,
  SpectralLayer,
} from "./types/enviss";
import { ECOSYSTEM_REGIONS, UI_COPY } from "./data/ecosystems";
import { simulateTrajectory } from "./utils/biophysicalModel";
import { IntroSplash } from "./components/IntroSplash";
import { SpatialViewport } from "./components/SpatialViewport";
import { TelemetryCharts } from "./components/TelemetryCharts";
import { AiSimulatorSection } from "./components/AiSimulatorSection";

const INITIAL_SCENARIOS: SavedScenario[] = [
  {
    id: "preset-kyzylkum-rest",
    name: "Kyzylkum: Rotational Quota + Fodder Seeding",
    regionId: "kyzylkum",
    climateScenario: "SSP2-4.5",
    interventions: {
      nativeRevegetation: 75,
      grazingReduction: 80,
      waterEfficiency: 55,
      salinityDrainage: 70,
    },
    ndvi2050: 0.344,
    biomass2050: 785,
    biomassGainKgHa: 530,
    carryingCapacity2050: 6.1,
    uncertaintyPct: 4.2,
    stability2050: 68.4,
  },
  {
    id: "preset-ustyurt-piosphere",
    name: "Ustyurt: Borehole Rotation + Takyr Catchments",
    regionId: "ustyurt",
    climateScenario: "SSP2-4.5",
    interventions: {
      nativeRevegetation: 65,
      grazingReduction: 80,
      waterEfficiency: 85,
      salinityDrainage: 60,
    },
    ndvi2050: 0.289,
    biomass2050: 645,
    biomassGainKgHa: 465,
    carryingCapacity2050: 5.0,
    uncertaintyPct: 4.5,
    stability2050: 62.8,
  },
];

export default function App() {
  const [showSplash, setShowSplash] = useState<boolean>(true);
  const [footerLogoFailed, setFooterLogoFailed] = useState<boolean>(false);
  const [lang, setLang] = useState<Language>("en");
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [selectedRegionId, setSelectedRegionId] = useState<string>("kyzylkum");
  const [activeYear, setActiveYear] = useState<number>(2038);
  const [layer, setLayer] = useState<SpectralLayer>("optical");
  const [climateScenario, setClimateScenario] =
    useState<ClimateScenarioId>("SSP2-4.5");

  const region = useMemo(
    () =>
      ECOSYSTEM_REGIONS.find((r) => r.id === selectedRegionId) ??
      ECOSYSTEM_REGIONS[0],
    [selectedRegionId]
  );

  const [interventions, setInterventions] = useState<InterventionParams>(
    region.defaultInterventions
  );

  const [savedScenarios, setSavedScenarios] =
    useState<SavedScenario[]>(INITIAL_SCENARIOS);
  const [aiAnalysis, setAiAnalysis] = useState<AiSimulationAnalysis | null>(
    null
  );
  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [checkedFieldSteps, setCheckedFieldSteps] = useState<
    Record<string, boolean>
  >({});
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const handleSelectRegion = (regionId: string) => {
    const next = ECOSYSTEM_REGIONS.find((r) => r.id === regionId);
    if (!next) return;
    setSelectedRegionId(regionId);
    setInterventions(next.defaultInterventions);
    setAiAnalysis(null);
    setAiError(null);
  };

  const trajectory = useMemo(
    () => simulateTrajectory(region, interventions, climateScenario),
    [region, interventions, climateScenario]
  );

  const activePoint = useMemo(
    () =>
      trajectory.find((p) => p.year === activeYear) ??
      trajectory[trajectory.length - 1],
    [trajectory, activeYear]
  );

  const baseline2026Point = useMemo(
    () => trajectory.find((p) => p.year === 2026) ?? trajectory[36],
    [trajectory]
  );

  const historical1995Point = useMemo(
    () => trajectory.find((p) => p.year === 1995) ?? trajectory[5],
    [trajectory]
  );

  const point2050 = trajectory[trajectory.length - 1];
  const copy = UI_COPY[lang];

  const handleResetBaseline = () => {
    setInterventions({
      nativeRevegetation: 0,
      grazingReduction: 0,
      waterEfficiency: 0,
      salinityDrainage: 0,
    });
  };

  const handleSaveScenario = () => {
    const avgEffort = Math.round(
      (interventions.nativeRevegetation +
        interventions.grazingReduction +
        interventions.waterEfficiency +
        interventions.salinityDrainage) /
        4
    );
    const shortName =
      lang === "uz"
        ? `${region.nameUz.split(" ")[0]}: ${avgEffort}% Tiklash`
        : `${region.nameEn.split(" ")[0]}: ${avgEffort}% Recovery`;

    const newScenario: SavedScenario = {
      id: `sc-${Date.now()}`,
      name: shortName,
      regionId: region.id,
      climateScenario,
      interventions: { ...interventions },
      ndvi2050: point2050.ndvi,
      biomass2050: point2050.biomassKgHa,
      biomassGainKgHa: Math.max(0, point2050.biomassKgHa - point2050.bauBiomassKgHa),
      carryingCapacity2050: point2050.carryingCapacity,
      uncertaintyPct: point2050.uncertainty,
      stability2050: point2050.stabilityIndex,
    };

    setSavedScenarios((prev) => [newScenario, ...prev]);
    setSaveFeedback(lang === "uz" ? "Saqlandi" : "Saved");
    setTimeout(() => setSaveFeedback(null), 1800);
  };

  const handleLoadScenario = (sc: SavedScenario) => {
    setSelectedRegionId(sc.regionId);
    setClimateScenario(sc.climateScenario);
    setInterventions(sc.interventions);
    setActiveYear(2050);
    setAiAnalysis(null);
  };

  const handleRunAiSimulation = async () => {
    setAiLoading(true);
    setAiError(null);
    const targetYear = activeYear > 2026 ? activeYear : 2050;
    const evalPoint =
      trajectory.find((p) => p.year === targetYear) ?? point2050;

    try {
      const response = await fetch("/api/simulate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lang,
          region: {
            id: region.id,
            name: lang === "uz" ? region.nameUz : region.nameEn,
            coordinates: region.coordinates,
            areaKm2: region.areaKm2,
            biome: lang === "uz" ? region.biomeUz : region.biomeEn,
            historicalSummary:
              lang === "uz"
                ? region.historicalSummaryUz
                : region.historicalSummaryEn,
            drivers: region.drivers.map((d) =>
              lang === "uz" ? `${d.period}: ${d.titleUz}` : `${d.period}: ${d.titleEn}`
            ),
          },
          year: targetYear,
          interventions,
          climateScenario,
          projectedMetrics: {
            ndvi: evalPoint.ndvi,
            biomassKgHa: evalPoint.biomassKgHa,
            carryingCapacity: evalPoint.carryingCapacity,
            bareSoilIndex: evalPoint.bareSoilIndex,
            soilMoisture: evalPoint.soilMoisture,
            stabilityIndex: evalPoint.stabilityIndex,
            uncertainty: evalPoint.uncertainty,
          },
          baseline2050: {
            ndvi: point2050.bauNdvi,
            biomassKgHa: point2050.bauBiomassKgHa,
            carryingCapacity: point2050.bauCarryingCapacity,
            bareSoilIndex: point2050.bauBareSoilIndex,
            soilMoisture: point2050.bauSoilMoisture,
          },
        }),
      });

      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload.error || `HTTP ${response.status}`);
      }
      setAiAnalysis(payload.analysis);
    } catch (err: unknown) {
      setAiError(
        err instanceof Error ? err.message : "Failed to run AI simulation."
      );
    } finally {
      setAiLoading(false);
    }
  };

  const handleExportJson = () => {
    const report = {
      platform: "E.N.V.I.S.S — Pasture Conditions Digital Twin",
      exportedAt: new Date().toISOString(),
      pastureRegion: lang === "uz" ? region.nameUz : region.nameEn,
      coordinates: region.coordinates,
      evaluationYear: activeYear,
      climateScenario,
      interventions,
      validationBenchmarks: region.validation,
      biophysicalSnapshot: activePoint,
      aiAnalysis,
      trajectory1990to2050: trajectory,
    };
    const blob = new Blob([JSON.stringify(report, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `enviss-pasture-${region.id}-${activeYear}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleExportCsv = () => {
    const headers = [
      "year",
      "savi_active",
      "savi_bau",
      "biomass_kg_dm_ha",
      "biomass_bau_kg_dm_ha",
      "carrying_capacity_su_10ha",
      "soil_moisture_m3_m3",
      "bare_soil_index",
      "surface_temp_c",
      "pasture_health_score",
      "uncertainty_pct",
    ];
    const rows = trajectory.map((p) =>
      [
        p.year,
        p.ndvi,
        p.bauNdvi,
        p.biomassKgHa,
        p.bauBiomassKgHa,
        p.carryingCapacity,
        p.soilMoisture,
        p.bareSoilIndex,
        p.surfaceTemp,
        p.stabilityIndex,
        p.uncertainty,
      ].join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `enviss-pasture-${region.id}-1990-2050.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const ndviDelta = activePoint.ndvi - baseline2026Point.ndvi;
  const biomassDelta = activePoint.biomassKgHa - baseline2026Point.biomassKgHa;
  const capacityDelta =
    activePoint.carryingCapacity - baseline2026Point.carryingCapacity;
  const stabilityDelta =
    activePoint.stabilityIndex - baseline2026Point.stabilityIndex;

  return (
    <>
      {showSplash && <IntroSplash onComplete={() => setShowSplash(false)} />}
      <motion.div
        initial={{ opacity: 0.92, scale: 0.992 }}
        animate={{
          opacity: showSplash ? 0.92 : 1,
          scale: showSplash ? 0.992 : 1,
        }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#0B0E17] dark:text-slate-100 transition-colors"
      >
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-[#0F1522]/95 backdrop-blur-xs border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-[1440px] mx-auto px-6 h-14 flex items-center justify-between gap-8">
          <a
            href="#ecosystems"
            className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
          >
            E.N.V.I.S.S
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300">
            <a
              href="#ecosystems"
              className="hover:text-slate-900 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.navEcosystems}
            </a>
            <a
              href="#historical"
              className="hover:text-slate-900 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.navHistorical}
            </a>
            <a
              href="#simulator"
              className="hover:text-slate-900 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.navSimulator}
            </a>
            <a
              href="#field-protocol"
              className="hover:text-slate-900 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.navField}
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={handleExportCsv}
              className="px-4 py-2 text-xs font-semibold rounded-md bg-slate-900 dark:bg-cyan-700 text-white hover:bg-slate-800 dark:hover:bg-cyan-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copy.exportCsvBtn}
            </button>
          </div>
        </div>
      </header>

      <div className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827]">
        <div className="max-w-[1440px] mx-auto px-6 py-2.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
            {ECOSYSTEM_REGIONS.map((item) => {
              const active = item.id === region.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectRegion(item.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? "bg-cyan-700 text-white"
                      : "bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  {lang === "uz" ? item.nameUz : item.nameEn}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden xl:inline text-xs font-mono text-slate-500 dark:text-slate-400">
              {region.sensors}
            </span>

            <div className="flex items-center p-0.5 bg-slate-100 dark:bg-slate-800 rounded-md">
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-2 py-1 text-[11px] font-mono font-medium rounded transition-colors cursor-pointer ${
                  lang === "en"
                    ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs"
                    : "text-slate-500 dark:text-slate-400"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("uz")}
                className={`px-2 py-1 text-[11px] font-mono font-medium rounded transition-colors cursor-pointer ${
                  lang === "uz"
                    ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs"
                    : "text-slate-500 dark:text-slate-400"
                }`}
              >
                UZ
              </button>
            </div>

            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-label="Toggle theme"
              className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => setShowSplash(true)}
              title={lang === "uz" ? "Kirish animatsiyasini ko'rish" : "Replay intro"}
              aria-label="Replay opening animation"
              className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <TvMinimalPlay className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-6 py-6 space-y-8">
        <section id="ecosystems" className="space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 mb-1.5">
                <span>{copy.activeRegionLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{region.coordinates}</span>
                <span aria-hidden="true">·</span>
                <span>{region.areaKm2.toLocaleString()} km²</span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
                {lang === "uz" ? region.nameUz : region.nameEn}
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                {lang === "uz"
                  ? region.historicalSummaryUz
                  : region.historicalSummaryEn}
              </p>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-6 items-start">
            <aside className="w-full lg:w-[360px] shrink-0 border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] rounded-lg p-5 space-y-6">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {copy.epochLabel}
                  </h2>
                  <span className="font-mono text-sm font-semibold text-cyan-700 dark:text-cyan-400">
                    {activeYear}
                  </span>
                </div>

                <input
                  type="range"
                  min={1990}
                  max={2050}
                  step={1}
                  value={activeYear}
                  onChange={(e) => setActiveYear(Number(e.target.value))}
                  className="w-full enviss-slider bg-slate-200 dark:bg-slate-700"
                />

                <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-2">
                  <span>1990</span>
                  <span
                    className={
                      activeYear <= 2026
                        ? "text-slate-700 dark:text-slate-300"
                        : "text-cyan-700 dark:text-cyan-400"
                    }
                  >
                    {activeYear <= 2026 ? copy.historicalTag : copy.projectedTag}
                  </span>
                  <span>2050</span>
                </div>

                <div className="grid grid-cols-6 gap-1 mt-3">
                  {[1995, 2006, 2015, 2026, 2038, 2050].map((yr) => (
                    <button
                      key={yr}
                      type="button"
                      onClick={() => setActiveYear(yr)}
                      className={`py-1 text-[11px] font-mono rounded border transition-colors cursor-pointer ${
                        activeYear === yr
                          ? "border-cyan-600 bg-cyan-50 dark:bg-cyan-950/50 text-cyan-800 dark:text-cyan-300 font-semibold"
                          : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                      }`}
                    >
                      {yr}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-200 dark:border-slate-800 pt-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {copy.interventionsTitle}
                  </h2>
                  <button
                    type="button"
                    onClick={handleResetBaseline}
                    className="flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>{copy.resetBtn}</span>
                  </button>
                </div>

                {[
                  {
                    key: "nativeRevegetation" as const,
                    label: copy.sliderReveg,
                    val: interventions.nativeRevegetation,
                  },
                  {
                    key: "grazingReduction" as const,
                    label: copy.sliderGrazing,
                    val: interventions.grazingReduction,
                  },
                  {
                    key: "waterEfficiency" as const,
                    label: copy.sliderWater,
                    val: interventions.waterEfficiency,
                  },
                  {
                    key: "salinityDrainage" as const,
                    label: copy.sliderSalinity,
                    val: interventions.salinityDrainage,
                  },
                ].map((ctrl) => (
                  <div key={ctrl.key} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-700 dark:text-slate-300">
                        {ctrl.label}
                      </span>
                      <span className="font-mono font-medium text-slate-900 dark:text-slate-100">
                        {ctrl.val}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={5}
                      value={ctrl.val}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setInterventions((prev) => ({ ...prev, [ctrl.key]: val }));
                        if (activeYear <= 2026) setActiveYear(2040);
                      }}
                      className="w-full enviss-slider bg-slate-200 dark:bg-slate-700"
                    />
                  </div>
                ))}
              </div>

              <div className="border-t border-slate-200 dark:border-slate-800 pt-5">
                <span className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                  {copy.climateLabel}
                </span>
                <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-md">
                  {(["SSP1-2.6", "SSP2-4.5", "SSP5-8.5"] as ClimateScenarioId[]).map(
                    (ssp) => (
                      <button
                        key={ssp}
                        type="button"
                        onClick={() => setClimateScenario(ssp)}
                        className={`py-1.5 text-[11px] font-mono rounded transition-colors cursor-pointer ${
                          climateScenario === ssp
                            ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white font-semibold shadow-xs"
                            : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
                        }`}
                      >
                        {ssp}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="border-t border-slate-200 dark:border-slate-800 pt-5 space-y-2.5">
                <button
                  type="button"
                  onClick={handleRunAiSimulation}
                  disabled={aiLoading}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-md bg-cyan-700 hover:bg-cyan-800 text-white disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {aiLoading ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Play className="w-3.5 h-3.5" />
                  )}
                  <span>{aiLoading ? copy.runningAiBtn : copy.runAiBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={handleSaveScenario}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium rounded-md border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <BookmarkPlus className="w-3.5 h-3.5" />
                  <span>{saveFeedback ? saveFeedback : copy.saveScenarioBtn}</span>
                </button>
              </div>
            </aside>

            <div className="flex-1 min-w-0 w-full space-y-4">
              <SpatialViewport
                region={region}
                activeYear={activeYear}
                activePoint={activePoint}
                historical1995Point={historical1995Point}
                layer={layer}
                onLayerChange={setLayer}
                onSelectRegion={handleSelectRegion}
                lang={lang}
              />

              <div className="grid grid-cols-2 lg:grid-cols-4 border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] rounded-lg divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800">
                <div className="p-4">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {copy.kpiNdvi}
                  </div>
                  <div className="mt-1 flex items-baseline">
                    <span className="font-mono text-2xl font-semibold text-slate-900 dark:text-white">
                      {activePoint.ndvi.toFixed(3)}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400 ml-1.5">
                      SAVI
                    </span>
                  </div>
                  <div
                    className={`mt-1 font-mono text-xs ${
                      ndviDelta >= 0
                        ? "text-emerald-700 dark:text-emerald-400"
                        : "text-rose-600 dark:text-rose-400"
                    }`}
                  >
                    {ndviDelta >= 0 ? "+" : ""}
                    {ndviDelta.toFixed(3)} · {copy.vs2026}
                  </div>
                </div>

                <div className="p-4">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {copy.kpiBiomass}
                  </div>
                  <div className="mt-1 flex items-baseline">
                    <span className="font-mono text-2xl font-semibold text-slate-900 dark:text-white">
                      {activePoint.biomassKgHa}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400 ml-1.5">
                      kg DM/ha
                    </span>
                  </div>
                  <div
                    className={`mt-1 font-mono text-xs ${
                      biomassDelta >= 0
                        ? "text-emerald-700 dark:text-emerald-400"
                        : "text-rose-600 dark:text-rose-400"
                    }`}
                  >
                    {biomassDelta >= 0 ? "+" : ""}
                    {biomassDelta} kg/ha · {copy.vs2026}
                  </div>
                </div>

                <div className="p-4">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {copy.kpiCapacity}
                  </div>
                  <div className="mt-1 flex items-baseline">
                    <span className="font-mono text-2xl font-semibold text-slate-900 dark:text-white">
                      {activePoint.carryingCapacity.toFixed(1)}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400 ml-1.5">
                      SU/10ha
                    </span>
                  </div>
                  <div
                    className={`mt-1 font-mono text-xs ${
                      capacityDelta >= 0
                        ? "text-emerald-700 dark:text-emerald-400"
                        : "text-rose-600 dark:text-rose-400"
                    }`}
                  >
                    {capacityDelta >= 0 ? "+" : ""}
                    {capacityDelta.toFixed(1)} · {copy.vs2026}
                  </div>
                </div>

                <div className="p-4">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {copy.kpiStability}
                  </div>
                  <div className="mt-1 flex items-baseline">
                    <span className="font-mono text-2xl font-semibold text-slate-900 dark:text-white">
                      {activePoint.stabilityIndex.toFixed(1)}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400 ml-1.5">
                      / 100
                    </span>
                  </div>
                  <div className="mt-1 font-mono text-xs text-slate-600 dark:text-slate-400">
                    <span
                      className={
                        stabilityDelta >= 0
                          ? "text-emerald-700 dark:text-emerald-400"
                          : "text-rose-600 dark:text-rose-400"
                      }
                    >
                      {stabilityDelta >= 0 ? "+" : ""}
                      {stabilityDelta.toFixed(1)}
                    </span>{" "}
                    · {copy.uncertaintyPrefix}: ±{activePoint.uncertainty}%
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <TelemetryCharts
          region={region}
          trajectory={trajectory}
          activeYear={activeYear}
          lang={lang}
        />

        <AiSimulatorSection
          lang={lang}
          aiAnalysis={aiAnalysis}
          aiLoading={aiLoading}
          aiError={aiError}
          onRunAi={handleRunAiSimulation}
          savedScenarios={savedScenarios}
          onLoadScenario={handleLoadScenario}
          onDeleteScenario={(id) =>
            setSavedScenarios((prev) => prev.filter((s) => s.id !== id))
          }
          checkedFieldSteps={checkedFieldSteps}
          onToggleFieldStep={(key) =>
            setCheckedFieldSteps((prev) => ({ ...prev, [key]: !prev[key] }))
          }
          onExportJson={handleExportJson}
          onExportCsv={handleExportCsv}
        />
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1522] mt-8">
        <div className="max-w-[1440px] mx-auto px-6 py-6 flex flex-col md:flex-row md:items-center justify-between gap-5 text-xs text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-full overflow-hidden bg-[#EDE9DF] border border-[#8E6A47]/40 shrink-0 flex items-center justify-center">
              {!footerLogoFailed ? (
                <img
                  src="/assets/aistudio/IMG_1184_301ff34d.jpeg"
                  alt="Lanetius Industries & Team Helix Emblem"
                  referrerPolicy="no-referrer"
                  onError={() => setFooterLogoFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="font-mono text-[10px] font-semibold text-[#6A1214]">
                  HELIX
                </span>
              )}
            </div>
            <div>
              <div className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                E.N.V.I.S.S · Pasture Conditions Digital Twin
              </div>
              <div className="font-mono text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                Powered by: Lanetius Industries &amp; team &ldquo;<span className="italic">helix</span>&rdquo;
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5 font-mono text-xs">
            <span className="text-slate-500 dark:text-slate-400">
              Feedback &amp; Direct Inquiries:
            </span>
            <a
              href="https://t.me/vivrelmomento"
              target="_blank"
              rel="noreferrer"
              className="text-cyan-700 dark:text-cyan-400 hover:underline"
            >
              Telegram: @vivrelmomento
            </a>
            <a
              href="mailto:apexorb7@gmail.com"
              className="text-cyan-700 dark:text-cyan-400 hover:underline"
            >
              E-mail: apexorb7@gmail.com
            </a>
          </div>
        </div>
      </footer>
      </motion.div>
    </>
  );
}
