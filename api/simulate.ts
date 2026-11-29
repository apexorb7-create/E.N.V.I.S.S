import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";

interface ApiReq {
  method?: string;
  body?: unknown;
}

interface ApiRes {
  statusCode: number;
  setHeader: (name: string, value: string) => void;
  end: (body?: string) => void;
  status?: (code: number) => { json: (data: unknown) => void };
}

function sendJson(res: ApiRes, statusCode: number, data: unknown) {
  if (typeof res.status === "function") {
    res.status(statusCode).json(data);
    return;
  }
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(data));
}

export default async function handler(req: ApiReq, res: ApiRes) {
  if (req.method !== "POST") {
    sendJson(res, 405, { error: "Method not allowed. Use POST." });
    return;
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      sendJson(res, 503, {
        error:
          "GEMINI_API_KEY is not configured. Add GEMINI_API_KEY in Vercel Project Settings > Environment Variables.",
      });
      return;
    }

    const body =
      typeof req.body === "string"
        ? (JSON.parse(req.body) as Record<string, unknown>)
        : ((req.body ?? {}) as Record<string, unknown>);

    const lang = body.lang === "uz" ? "uz" : "en";
    const region = body.region as
      | {
          name?: string;
          coordinates?: string;
          areaKm2?: number;
          biome?: string;
          historicalSummary?: string;
          drivers?: string[];
        }
      | undefined;
    const year = body.year as number | undefined;
    const interventions = body.interventions as
      | {
          nativeRevegetation?: number;
          grazingReduction?: number;
          waterEfficiency?: number;
          salinityDrainage?: number;
        }
      | undefined;
    const climateScenario = body.climateScenario as string | undefined;
    const projectedMetrics = body.projectedMetrics as
      | {
          ndvi?: number;
          biomassKgHa?: number;
          carryingCapacity?: number;
          bareSoilIndex?: number;
          soilMoisture?: number;
          stabilityIndex?: number;
          uncertainty?: number;
        }
      | undefined;
    const baseline2050 = body.baseline2050 as
      | {
          ndvi?: number;
          biomassKgHa?: number;
          carryingCapacity?: number;
          bareSoilIndex?: number;
          soilMoisture?: number;
        }
      | undefined;

    if (!region || !interventions || !projectedMetrics || !baseline2050) {
      sendJson(res, 400, { error: "Missing required simulation payload fields." });
      return;
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });

    const languageInstruction =
      lang === "uz"
        ? "Write all narrative strings in crisp, natural academic Uzbek (Lotin yozuvi), preserving standard international scientific acronyms (SAVI, NDVI, Sentinel-1 SAR, BSI, LST, kg DM/ha, SSP)."
        : "Write all narrative strings in crisp, natural academic English, preserving standard scientific acronyms (SAVI, NDVI, Sentinel-1 SAR, BSI, LST, kg DM/ha, SSP).";

    const prompt = `Analyze this Pasture Conditions Digital Twin scenario for E.N.V.I.S.S (Uzspace Hackathon — Pasture Conditions):

Target Pasture Rangeland: ${region.name} (${region.coordinates}, Area: ${region.areaKm2} km², Biome: ${region.biome})
Historical Context (1990-2026): ${region.historicalSummary}
Known Degradation Drivers: ${(region.drivers || []).join("; ")}
Evaluation Target Year: ${year}
Climate Pathway: ${climateScenario}

Pasture Restoration & Grazing Management Interventions Applied:
- Native Fodder Shrub Seeding (Haloxylon / Artemisia / Kochia): ${interventions.nativeRevegetation}%
- Stocking Rate Quota Alignment (reducing overgrazing pressure): ${interventions.grazingReduction}%
- Watering-Point & Runoff Micro-Catchment Rotation: ${interventions.waterEfficiency}%
- Rotational Paddock Rest & Soil Crust Protection: ${interventions.salinityDrainage}%

Quantitative Biophysical Model Output at Year ${year}:
- Projected SAVI/NDVI: ${projectedMetrics.ndvi} (vs Business-as-Usual 2050: ${baseline2050.ndvi})
- Standing Forage Biomass: ${projectedMetrics.biomassKgHa} kg DM/ha (vs BAU 2050: ${baseline2050.biomassKgHa} kg DM/ha)
- Grazing Carrying Capacity: ${projectedMetrics.carryingCapacity} sheep units/10ha (vs BAU 2050: ${baseline2050.carryingCapacity})
- Bare Soil Index (BSI): ${projectedMetrics.bareSoilIndex} (vs BAU 2050: ${baseline2050.bareSoilIndex})
- Soil Moisture (Sentinel-1 SAR derived): ${projectedMetrics.soilMoisture} m3/m3 (vs BAU 2050: ${baseline2050.soilMoisture})
- Pasture Health Score: ${projectedMetrics.stabilityIndex}/100 (±${projectedMetrics.uncertainty}% model uncertainty)

Provide a rigorous, scientifically grounded ecological assessment, causal mechanism linking historical overgrazing/piosphere degradation to the simulated interventions, quantified pasture recovery outcomes, key uncertainties/risks, and concrete field transect validation protocols.`;

    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: prompt,
      config: {
        systemInstruction: `You are the lead rangeland remote-sensing and pasture ecology scientist for E.N.V.I.S.S, specializing in Uzbekistan desert, steppe, foothill, and sub-alpine pastures using Copernicus Sentinel-2 (SAVI/NDVI/BSI), Sentinel-1 SAR soil moisture, and ERA5 climate datasets. ${languageInstruction} Be concise, quantitative, objective, and avoid hype.`,
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            executiveSummary: {
              type: Type.STRING,
              description:
                "2-3 sentence scientific synthesis of how the proposed interventions alter the ecosystem trajectory compared to the business-as-usual baseline.",
            },
            causalDiagnosis: {
              type: Type.STRING,
              description:
                "2-3 sentence explanation of historical degradation mechanisms and how the modeled interventions counteract them.",
            },
            projectedOutcomes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  indicator: { type: Type.STRING },
                  projectedDelta: { type: Type.STRING },
                  timeframe: { type: Type.STRING },
                  confidence: { type: Type.STRING },
                },
                required: ["indicator", "projectedDelta", "timeframe", "confidence"],
              },
            },
            uncertaintiesAndRisks: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description:
                "3 concise scientific uncertainties, climate tipping thresholds, or secondary hydrological feedback risks.",
            },
            fieldValidationProtocol: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  method: { type: Type.STRING },
                  verificationMetric: { type: Type.STRING },
                },
                required: ["title", "method", "verificationMetric"],
              },
            },
          },
          required: [
            "executiveSummary",
            "causalDiagnosis",
            "projectedOutcomes",
            "uncertaintiesAndRisks",
            "fieldValidationProtocol",
          ],
        },
      },
    });

    const rawText = (response.text ?? "{}").trim();
    const parsed = JSON.parse(rawText);
    sendJson(res, 200, {
      analysis: parsed,
      generatedAt: new Date().toISOString(),
    });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Failed to run AI scenario simulation.";
    console.error("Vercel Gemini simulation error:", err);
    sendJson(res, 500, { error: message });
  }
}
