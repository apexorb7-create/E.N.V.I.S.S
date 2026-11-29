import {
  BiophysicalPoint,
  ClimateScenarioId,
  EcosystemRegion,
  HistoricalAnchor,
  InterventionParams,
} from "../types/enviss";

function interpolateAnchors(anchors: HistoricalAnchor[], year: number): HistoricalAnchor {
  if (year <= anchors[0].year) return anchors[0];
  const last = anchors[anchors.length - 1];
  if (year >= last.year) return last;

  for (let i = 0; i < anchors.length - 1; i++) {
    const a = anchors[i];
    const b = anchors[i + 1];
    if (year >= a.year && year <= b.year) {
      const t = (year - a.year) / (b.year - a.year);
      return {
        year,
        ndvi: a.ndvi + (b.ndvi - a.ndvi) * t,
        biomassKgHa: a.biomassKgHa + (b.biomassKgHa - a.biomassKgHa) * t,
        soilMoisture: a.soilMoisture + (b.soilMoisture - a.soilMoisture) * t,
        surfaceTemp: a.surfaceTemp + (b.surfaceTemp - a.surfaceTemp) * t,
        bareSoilIndex: a.bareSoilIndex + (b.bareSoilIndex - a.bareSoilIndex) * t,
        carryingCapacity: a.carryingCapacity + (b.carryingCapacity - a.carryingCapacity) * t,
        actualStocking: a.actualStocking + (b.actualStocking - a.actualStocking) * t,
      };
    }
  }
  return last;
}

function getClimateMultipliers(climate: ClimateScenarioId) {
  switch (climate) {
    case "SSP1-2.6":
      return { tempDrift2050: 0.7, moistureDrift: 0.006, ndviStress: -0.008, uncertaintyBase: 3.4 };
    case "SSP2-4.5":
      return { tempDrift2050: 1.8, moistureDrift: -0.014, ndviStress: -0.022, uncertaintyBase: 4.8 };
    case "SSP5-8.5":
      return { tempDrift2050: 3.2, moistureDrift: -0.034, ndviStress: -0.048, uncertaintyBase: 6.8 };
  }
}

function computePastureHealth(
  ndvi: number,
  moisture: number,
  bareSoilIndex: number,
  temp: number
): number {
  const vegScore = Math.min(1, Math.max(0, ndvi / 0.56)) * 38;
  const moistureScore = Math.min(1, Math.max(0, moisture / 0.3)) * 24;
  const coverScore = Math.min(1, Math.max(0, 1 - bareSoilIndex / 0.75)) * 26;
  const thermalScore = Math.min(1, Math.max(0, 1 - Math.max(0, temp - 20) / 22)) * 12;
  return Number(
    Math.min(98, Math.max(10, vegScore + moistureScore + coverScore + thermalScore)).toFixed(1)
  );
}

export function simulateTrajectory(
  region: EcosystemRegion,
  interventions: InterventionParams,
  climateScenario: ClimateScenarioId
): BiophysicalPoint[] {
  const base2026 = interpolateAnchors(region.anchors, 2026);
  const clim = getClimateMultipliers(climateScenario);
  const s = region.sensitivities;

  const seeding = interventions.nativeRevegetation / 100;
  const quota = interventions.grazingReduction / 100;
  const waterRot = interventions.waterEfficiency / 100;
  const paddockRest = interventions.salinityDrainage / 100;

  const rawLift =
    seeding * s.revegetationGain +
    quota * s.grazingGain +
    waterRot * s.waterGain +
    paddockRest * s.salinityGain;
  const synergyBonus = Math.min(0.038, seeding * quota * 0.035 + quota * paddockRest * 0.028);
  const totalNdviLift2050 = rawLift + synergyBonus;

  const points: BiophysicalPoint[] = [];

  for (let year = 1990; year <= 2050; year++) {
    if (year <= 2026) {
      const obs = interpolateAnchors(region.anchors, year);
      const health = computePastureHealth(
        obs.ndvi,
        obs.soilMoisture,
        obs.bareSoilIndex,
        obs.surfaceTemp
      );
      points.push({
        year,
        ndvi: Number(obs.ndvi.toFixed(3)),
        bauNdvi: Number(obs.ndvi.toFixed(3)),
        biomassKgHa: Math.round(obs.biomassKgHa),
        bauBiomassKgHa: Math.round(obs.biomassKgHa),
        soilMoisture: Number(obs.soilMoisture.toFixed(3)),
        bauSoilMoisture: Number(obs.soilMoisture.toFixed(3)),
        surfaceTemp: Number(obs.surfaceTemp.toFixed(1)),
        bauSurfaceTemp: Number(obs.surfaceTemp.toFixed(1)),
        bareSoilIndex: Number(obs.bareSoilIndex.toFixed(2)),
        bauBareSoilIndex: Number(obs.bareSoilIndex.toFixed(2)),
        carryingCapacity: Number(obs.carryingCapacity.toFixed(1)),
        bauCarryingCapacity: Number(obs.carryingCapacity.toFixed(1)),
        stabilityIndex: health,
        bauStabilityIndex: health,
        uncertainty: 1.4,
      });
    } else {
      const linearT = (year - 2026) / 24;
      const responseT = 1 - Math.pow(1 - linearT, 1.5);

      const bauNdvi = Math.max(
        0.05,
        base2026.ndvi + clim.ndviStress * s.climateVulnerability * linearT
      );
      const activeNdvi = Math.min(
        0.84,
        Math.max(0.06, bauNdvi + totalNdviLift2050 * responseT)
      );

      const ndviRatioBau = bauNdvi / Math.max(0.05, base2026.ndvi);
      const ndviRatioActive = activeNdvi / Math.max(0.05, base2026.ndvi);

      const bauBiomass = Math.max(70, Math.round(base2026.biomassKgHa * Math.pow(ndviRatioBau, 1.18)));
      const activeBiomass = Math.round(base2026.biomassKgHa * Math.pow(ndviRatioActive, 1.18));

      const bauMoisture = Math.max(
        0.04,
        base2026.soilMoisture + clim.moistureDrift * s.climateVulnerability * linearT
      );
      const moistureGain =
        (waterRot * 0.046 + seeding * 0.028 + paddockRest * 0.022) * responseT;
      const activeMoisture = Math.min(0.42, bauMoisture + moistureGain);

      const bauTemp = base2026.surfaceTemp + clim.tempDrift2050 * linearT;
      const coolingEffect = (seeding * 1.3 + paddockRest * 0.8 + waterRot * 0.5) * responseT;
      const activeTemp = bauTemp - coolingEffect;

      const bauBareSoil = Math.min(
        0.82,
        base2026.bareSoilIndex + (climateScenario === "SSP5-8.5" ? 0.14 : 0.07) * linearT
      );
      const coverRecoveryFrac = Math.min(
        0.65,
        (seeding * 0.28 + quota * 0.24 + paddockRest * 0.22) * responseT
      );
      const activeBareSoil = Math.max(0.06, bauBareSoil * (1 - coverRecoveryFrac));

      const bauCapacity = Number((bauBiomass / 132).toFixed(1));
      const activeCapacity = Number((activeBiomass / 128).toFixed(1));

      const healthActive = computePastureHealth(
        activeNdvi,
        activeMoisture,
        activeBareSoil,
        activeTemp
      );
      const healthBau = computePastureHealth(
        bauNdvi,
        bauMoisture,
        bauBareSoil,
        bauTemp
      );

      const uncertainty = Number(
        (clim.uncertaintyBase * (0.35 + 0.65 * linearT) + (seeding + quota) * 0.7).toFixed(1)
      );

      points.push({
        year,
        ndvi: Number(activeNdvi.toFixed(3)),
        bauNdvi: Number(bauNdvi.toFixed(3)),
        biomassKgHa: activeBiomass,
        bauBiomassKgHa: bauBiomass,
        soilMoisture: Number(activeMoisture.toFixed(3)),
        bauSoilMoisture: Number(bauMoisture.toFixed(3)),
        surfaceTemp: Number(activeTemp.toFixed(1)),
        bauSurfaceTemp: Number(bauTemp.toFixed(1)),
        bareSoilIndex: Number(activeBareSoil.toFixed(2)),
        bauBareSoilIndex: Number(bauBareSoil.toFixed(2)),
        carryingCapacity: activeCapacity,
        bauCarryingCapacity: bauCapacity,
        stabilityIndex: healthActive,
        bauStabilityIndex: healthBau,
        uncertainty,
      });
    }
  }

  return points;
}

export function computeRadarProfile(
  point: BiophysicalPoint
): { labelKey: string; value: number }[] {
  const veg = Math.min(100, Math.round((point.ndvi / 0.58) * 100));
  const biomass = Math.min(100, Math.round((point.biomassKgHa / 1600) * 100));
  const water = Math.min(100, Math.round((point.soilMoisture / 0.34) * 100));
  const cover = Math.min(100, Math.max(10, Math.round((1 - point.bareSoilIndex / 0.78) * 100)));
  const thermal = Math.min(
    100,
    Math.max(15, Math.round((1 - Math.max(0, point.surfaceTemp - 18) / 24) * 100))
  );
  const resilience = Math.min(100, Math.round(point.stabilityIndex));

  return [
    { labelKey: "veg", value: veg },
    { labelKey: "biomass", value: biomass },
    { labelKey: "water", value: water },
    { labelKey: "cover", value: cover },
    { labelKey: "thermal", value: thermal },
    { labelKey: "resilience", value: resilience },
  ];
}
