import React from "react";
import {
  AlertTriangle,
  CheckSquare,
  Download,
  Loader2,
  Play,
  Square,
  Trash2,
} from "lucide-react";
import {
  AiSimulationAnalysis,
  Language,
  SavedScenario,
} from "../types/enviss";
import { UI_COPY } from "../data/ecosystems";

interface AiSimulatorSectionProps {
  lang: Language;
  aiAnalysis: AiSimulationAnalysis | null;
  aiLoading: boolean;
  aiError: string | null;
  onRunAi: () => void;
  savedScenarios: SavedScenario[];
  onLoadScenario: (scenario: SavedScenario) => void;
  onDeleteScenario: (id: string) => void;
  checkedFieldSteps: Record<string, boolean>;
  onToggleFieldStep: (key: string) => void;
  onExportJson: () => void;
  onExportCsv: () => void;
}

export const AiSimulatorSection: React.FC<AiSimulatorSectionProps> = ({
  lang,
  aiAnalysis,
  aiLoading,
  aiError,
  onRunAi,
  savedScenarios,
  onLoadScenario,
  onDeleteScenario,
  checkedFieldSteps,
  onToggleFieldStep,
  onExportJson,
  onExportCsv,
}) => {
  const copy = UI_COPY[lang];

  return (
    <div className="space-y-8">
      <section
        id="simulator"
        className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] rounded-lg p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
              {copy.aiSectionTitle}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
              {copy.aiSectionSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onRunAi}
            disabled={aiLoading}
            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md bg-cyan-700 hover:bg-cyan-800 text-white disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {aiLoading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Play className="w-3.5 h-3.5" />
            )}
            <span>{aiLoading ? copy.runningAiBtn : copy.runAiBtn}</span>
          </button>
        </div>

        {aiError && (
          <div className="mt-5 p-4 border border-rose-300 dark:border-rose-900/70 bg-rose-50 dark:bg-rose-950/30 rounded-md flex items-start gap-3 text-sm text-rose-800 dark:text-rose-300">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <p className="font-medium">
                {lang === "uz"
                  ? "AI simulyatsiya so'rovida xatolik yuz berdi"
                  : "AI scenario request could not be completed"}
              </p>
              <p className="text-xs mt-1 font-mono">{aiError}</p>
            </div>
          </div>
        )}

        {aiLoading && (
          <div className="mt-6 space-y-4">
            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-3/4 animate-pulse" />
            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-5/6 animate-pulse" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="h-24 bg-slate-100 dark:bg-slate-800/70 rounded animate-pulse" />
              <div className="h-24 bg-slate-100 dark:bg-slate-800/70 rounded animate-pulse" />
              <div className="h-24 bg-slate-100 dark:bg-slate-800/70 rounded animate-pulse" />
            </div>
          </div>
        )}

        {!aiLoading && !aiAnalysis && !aiError && (
          <div className="py-10 text-center max-w-xl mx-auto">
            <h3 className="font-display text-base font-semibold text-slate-800 dark:text-slate-200">
              {copy.aiEmptyTitle}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
              {copy.aiEmptyBody}
            </p>
          </div>
        )}

        {!aiLoading && aiAnalysis && (
          <div className="mt-6 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-2">
                  {lang === "uz" ? "Ssenariy Sintez Xulosasi" : "Executive Synthesis"}
                </h3>
                <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                  {aiAnalysis.executiveSummary}
                </p>
              </div>
              <div>
                <h3 className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-2">
                  {lang === "uz"
                    ? "Tarixiy Sabablar va Tiklash Mexanizmi"
                    : "Overgrazing Drivers & Recovery Mechanism"}
                </h3>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {aiAnalysis.causalDiagnosis}
                </p>
              </div>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-800 pt-5">
              <h3 className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-3">
                {lang === "uz"
                  ? "Ehtimoliy Ekologik Ta'sirlar"
                  : "Projected Pasture Recovery Outcomes"}
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-500 dark:text-slate-400">
                      <th className="py-2 pr-4 font-medium">
                        {lang === "uz" ? "Ko'rsatkich" : "Indicator"}
                      </th>
                      <th className="py-2 px-4 font-medium">
                        {lang === "uz" ? "Ehtimoliy O'zgarish" : "Projected Delta"}
                      </th>
                      <th className="py-2 px-4 font-medium">
                        {lang === "uz" ? "Muddat" : "Timeframe"}
                      </th>
                      <th className="py-2 pl-4 font-medium text-right">
                        {lang === "uz" ? "Ishonchlilik" : "Confidence"}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {aiAnalysis.projectedOutcomes.map((item, idx) => (
                      <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                        <td className="py-2.5 pr-4 font-medium text-slate-900 dark:text-slate-100">
                          {item.indicator}
                        </td>
                        <td className="py-2.5 px-4 font-mono text-cyan-700 dark:text-cyan-400">
                          {item.projectedDelta}
                        </td>
                        <td className="py-2.5 px-4 font-mono text-xs text-slate-600 dark:text-slate-400">
                          {item.timeframe}
                        </td>
                        <td className="py-2.5 pl-4 font-mono text-xs text-right text-slate-700 dark:text-slate-300">
                          {item.confidence}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-800 pt-5">
              <h3 className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-3">
                {lang === "uz"
                  ? "Model Noaniqliklari va Xavf Omillari"
                  : "Model Uncertainties & Drought Risks"}
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {aiAnalysis.uncertaintiesAndRisks.map((risk, idx) => (
                  <li
                    key={idx}
                    className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed border-t border-slate-200 dark:border-slate-800 pt-2.5"
                  >
                    <span className="font-mono text-amber-600 dark:text-amber-400 mr-1.5">
                      0{idx + 1}.
                    </span>
                    {risk}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>

      <section className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] rounded-lg p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
            {copy.comparisonTitle}
          </h2>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
            {savedScenarios.length}{" "}
            {lang === "uz" ? "ta saqlangan ssenariy" : "saved scenarios"}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-500 dark:text-slate-400">
                <th className="py-2 pr-4 font-medium">
                  {lang === "uz" ? "Ssenariy Nomi" : "Scenario"}
                </th>
                <th className="py-2 px-3 font-medium">IPCC</th>
                <th className="py-2 px-3 font-medium text-right">SAVI 2050</th>
                <th className="py-2 px-3 font-medium text-right">
                  {lang === "uz" ? "Biomassa" : "Biomass"}
                </th>
                <th className="py-2 px-3 font-medium text-right">
                  {lang === "uz" ? "O'sish" : "Forage Gain"}
                </th>
                <th className="py-2 px-3 font-medium text-right">
                  {lang === "uz" ? "Sig'im" : "Capacity"}
                </th>
                <th className="py-2 px-3 font-medium text-right">
                  {lang === "uz" ? "Noaniqlik" : "Uncertainty"}
                </th>
                <th className="py-2 pl-3 font-medium text-right">
                  {lang === "uz" ? "Amal" : "Action"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {savedScenarios.map((sc) => (
                <tr key={sc.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="py-2.5 pr-4 font-medium text-slate-900 dark:text-slate-100">
                    {sc.name}
                  </td>
                  <td className="py-2.5 px-3 font-mono text-xs text-slate-600 dark:text-slate-400">
                    {sc.climateScenario}
                  </td>
                  <td className="py-2.5 px-3 font-mono text-right text-slate-900 dark:text-slate-100">
                    {sc.ndvi2050.toFixed(3)}
                  </td>
                  <td className="py-2.5 px-3 font-mono text-right text-slate-800 dark:text-slate-200">
                    {sc.biomass2050} kg/ha
                  </td>
                  <td className="py-2.5 px-3 font-mono text-right text-emerald-700 dark:text-emerald-400">
                    +{sc.biomassGainKgHa} kg/ha
                  </td>
                  <td className="py-2.5 px-3 font-mono text-right text-slate-700 dark:text-slate-300">
                    {sc.carryingCapacity2050} SU/10ha
                  </td>
                  <td className="py-2.5 px-3 font-mono text-right text-slate-500">
                    ±{sc.uncertaintyPct}%
                  </td>
                  <td className="py-2.5 pl-3 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onLoadScenario(sc)}
                      className="text-xs font-medium text-cyan-700 dark:text-cyan-400 hover:underline mr-3 cursor-pointer"
                    >
                      {lang === "uz" ? "Yuklash" : "Load"}
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteScenario(sc.id)}
                      aria-label="Delete scenario"
                      className="text-slate-400 hover:text-rose-600 transition-colors cursor-pointer align-middle"
                    >
                      <Trash2 className="w-3.5 h-3.5 inline" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section
        id="field-protocol"
        className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] rounded-lg p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
              {copy.fieldSectionTitle}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              {copy.fieldSectionSubtitle}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onExportCsv}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{copy.exportCsvBtn}</span>
            </button>
            <button
              type="button"
              onClick={onExportJson}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{copy.exportJsonBtn}</span>
            </button>
          </div>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {(
            aiAnalysis?.fieldValidationProtocol ?? [
              {
                title:
                  lang === "uz"
                    ? "100m x 100m transektda quruq ozuqa biomassasini o'lchash"
                    : "Clipped Forage Biomass & Species Transect Sampling",
                method:
                  lang === "uz"
                    ? "Sentinel-2 SAVI piksel markazlarida 1m² kvadrantlardan Artemisia/Kochia quruq massasini tortish."
                    : "Harvest 1m² calibration quadrats aligned to Sentinel-2 SAVI pixels to verify kg DM/ha.",
                verificationMetric: "RMSE < 45 kg/ha · R² ≥ 0.82",
              },
              {
                title:
                  lang === "uz"
                    ? "Piosfera halqalarida chorva izi va tuproq zichligini tekshirish"
                    : "Borehole Piosphere Soil Crust & Moisture Probe Check",
                method:
                  lang === "uz"
                    ? "Quduqdan 200m, 800m va 2000m masofalarda TDR namlik va penetrometr o'lchovlari."
                    : "Measure TDR moisture and compaction at 200m, 800m, and 2000m radii from watering wells.",
                verificationMetric: "BSI drop ≥ 0.12 · SAR R² > 0.78",
              },
              {
                title:
                  lang === "uz"
                    ? "Pilot almashlab boqish uchastkasini 12 oy kuzatish"
                    : "12-Month Rotational Exclosure Control Plot",
                method:
                  lang === "uz"
                    ? "20 gektarlik devorlangan tajriba maydonini qo'shni ochiq yaylov bilan dron va NDVI orqali solishtirish."
                    : "Compare fenced rest-paddock recovery against open-grazed control via seasonal UAV + Sentinel-2.",
                verificationMetric:
                  lang === "uz" ? "Biomassa +30% · Urchish ≥ 65%" : "Biomass +30% · Seed-set ≥ 65%",
              },
            ]
          ).map((step, idx) => {
            const key = `${idx}-${step.title.slice(0, 12)}`;
            const checked = !!checkedFieldSteps[key];
            return (
              <div
                key={key}
                onClick={() => onToggleFieldStep(key)}
                className="py-3.5 flex items-start justify-between gap-4 cursor-pointer hover:bg-slate-50/80 dark:hover:bg-slate-800/30 px-2 -mx-2 rounded transition-colors"
              >
                <div className="flex items-start gap-3">
                  {checked ? (
                    <CheckSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <Square className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p
                      className={`text-sm font-medium ${
                        checked
                          ? "line-through text-slate-400 dark:text-slate-500"
                          : "text-slate-900 dark:text-slate-100"
                      }`}
                    >
                      {step.title}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      {step.method}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs text-cyan-700 dark:text-cyan-400 whitespace-nowrap shrink-0">
                  {step.verificationMetric}
                </span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
