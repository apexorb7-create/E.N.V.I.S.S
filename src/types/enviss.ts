export type Language = "en" | "uz";

export type SpectralLayer = "optical" | "ndvi" | "sar" | "salinity";

export type ClimateScenarioId = "SSP1-2.6" | "SSP2-4.5" | "SSP5-8.5";

export type ChartMetricId = "ndvi" | "biomass" | "soilMoisture" | "bareSoil";

export interface HistoricalAnchor {
  year: number;
  ndvi: number; // SAVI / NDVI composite
  biomassKgHa: number; // kg Dry Matter / ha
  soilMoisture: number; // m3/m3
  surfaceTemp: number; // deg C
  bareSoilIndex: number; // 0 - 1 BSI
  carryingCapacity: number; // sheep units / 10 ha
  actualStocking: number; // sheep units / 10 ha
}

export interface MonitoringZone {
  id: string;
  labelUz: string;
  labelEn: string;
  xPct: number;
  yPct: number;
  polygonPoints: string;
  focusMetricUz: string;
  focusMetricEn: string;
}

export interface DegradationDriver {
  period: string;
  titleUz: string;
  titleEn: string;
  detailUz: string;
  detailEn: string;
  severity: "critical" | "elevated" | "moderate";
}

export interface ValidationMetrics {
  rSquared: number;
  rmseKgHa: number;
  f1Score: number;
  groundPlots: number;
  referenceSource: string;
}

export interface EcosystemRegion {
  id: string;
  nameUz: string;
  nameEn: string;
  biomeUz: string;
  biomeEn: string;
  coordinates: string;
  latCenter: number;
  lonCenter: number;
  areaKm2: number;
  mapPin: { x: number; y: number };
  satelliteImage: string;
  historicalSummaryUz: string;
  historicalSummaryEn: string;
  sensors: string;
  validation: ValidationMetrics;
  anchors: HistoricalAnchor[];
  zones: MonitoringZone[];
  drivers: DegradationDriver[];
  sensitivities: {
    revegetationGain: number;
    grazingGain: number;
    waterGain: number;
    salinityGain: number;
    climateVulnerability: number;
  };
  defaultInterventions: InterventionParams;
}

export interface InterventionParams {
  nativeRevegetation: number; // Native fodder shrub seeding (0-100%)
  grazingReduction: number; // Stocking quota alignment (0-100%)
  waterEfficiency: number; // Watering-point & micro-catchment rotation (0-100%)
  salinityDrainage: number; // Rotational paddock rest & soil crust protection (0-100%)
}

export interface BiophysicalPoint {
  year: number;
  ndvi: number;
  bauNdvi: number;
  biomassKgHa: number;
  bauBiomassKgHa: number;
  soilMoisture: number;
  bauSoilMoisture: number;
  surfaceTemp: number;
  bauSurfaceTemp: number;
  bareSoilIndex: number;
  bauBareSoilIndex: number;
  carryingCapacity: number;
  bauCarryingCapacity: number;
  stabilityIndex: number;
  bauStabilityIndex: number;
  uncertainty: number; // +/- %
}

export interface SavedScenario {
  id: string;
  name: string;
  regionId: string;
  climateScenario: ClimateScenarioId;
  interventions: InterventionParams;
  ndvi2050: number;
  biomass2050: number;
  biomassGainKgHa: number;
  carryingCapacity2050: number;
  uncertaintyPct: number;
  stability2050: number;
}

export interface AiOutcomeItem {
  indicator: string;
  projectedDelta: string;
  timeframe: string;
  confidence: string;
}

export interface FieldValidationItem {
  title: string;
  method: string;
  verificationMetric: string;
}

export interface AiSimulationAnalysis {
  executiveSummary: string;
  causalDiagnosis: string;
  projectedOutcomes: AiOutcomeItem[];
  uncertaintiesAndRisks: string[];
  fieldValidationProtocol: FieldValidationItem[];
}
