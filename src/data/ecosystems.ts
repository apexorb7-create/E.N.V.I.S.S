import { EcosystemRegion, Language } from "../types/enviss";

export const ECOSYSTEM_REGIONS: EcosystemRegion[] = [
  {
    id: "kyzylkum",
    nameUz: "Markaziy Qizilqum Yaylovlari",
    nameEn: "Central Kyzylkum Rangelands",
    biomeUz: "Shuvoq-saksovul cho'l yaylovi",
    biomeEn: "Artemisia-Haloxylon Desert Pasture",
    coordinates: "41.85° N, 63.40° E",
    latCenter: 41.85,
    lonCenter: 63.4,
    areaKm2: 92500,
    mapPin: { x: 88, y: 54 },
    satelliteImage: "/src/assets/images/sat_kyzylkum_steppe_1795942900747.jpg",
    sensors: "Sentinel-2 SAVI/BSI · Sentinel-1 SAR · Landsat 5/8 · ERA5",
    validation: {
      rSquared: 0.84,
      rmseKgHa: 42.5,
      f1Score: 0.86,
      groundPlots: 148,
      referenceSource: "Karakul Rangeland Transects (2018–2025)",
    },
    historicalSummaryUz:
      "Markaziy Qizilqum yaylovlarida artesian quduqlar atrofida yil davomida me'yordan ortiq mol boqish va bahorgi namlik defitsiti ozuqa biomassasini 42% ga kamaytirib, barxan qumlari harakatchanligini kuchaytirdi.",
    historicalSummaryEn:
      "Year-round livestock concentration around artesian boreholes and declining spring moisture reduced edible Artemisia-Haloxylon pasture biomass by 42% since 1990, expanding bare sand corridors.",
    anchors: [
      { year: 1990, ndvi: 0.228, biomassKgHa: 540, soilMoisture: 0.145, surfaceTemp: 33.4, bareSoilIndex: 0.28, carryingCapacity: 4.2, actualStocking: 4.1 },
      { year: 1998, ndvi: 0.211, biomassKgHa: 485, soilMoisture: 0.136, surfaceTemp: 34.2, bareSoilIndex: 0.33, carryingCapacity: 3.8, actualStocking: 4.8 },
      { year: 2006, ndvi: 0.189, biomassKgHa: 410, soilMoisture: 0.122, surfaceTemp: 35.5, bareSoilIndex: 0.41, carryingCapacity: 3.2, actualStocking: 5.5 },
      { year: 2015, ndvi: 0.169, biomassKgHa: 348, soilMoisture: 0.11, surfaceTemp: 36.7, bareSoilIndex: 0.49, carryingCapacity: 2.7, actualStocking: 5.9 },
      { year: 2026, ndvi: 0.158, biomassKgHa: 312, soilMoisture: 0.102, surfaceTemp: 37.5, bareSoilIndex: 0.54, carryingCapacity: 2.4, actualStocking: 6.2 },
    ],
    zones: [
      {
        id: "kyz-z1",
        labelUz: "Qadimgi o'zan namlik koridori",
        labelEn: "Paleo-Channel Fodder Corridor",
        xPct: 48,
        yPct: 36,
        polygonPoints: "24,18 68,26 74,48 36,42",
        focusMetricUz: "Bahorgi efemer biomassa · SAVI 0.21",
        focusMetricEn: "Spring ephemeral biomass · SAVI 0.21",
      },
      {
        id: "kyz-z2",
        labelUz: "Harakatchan barxan degradatsiya kamari",
        labelEn: "Overgrazed Dune Encroachment Belt",
        xPct: 42,
        yPct: 72,
        polygonPoints: "18,56 64,58 60,88 16,84",
        focusMetricUz: "BSI yalang'och tuproq · Shuvoq-izeng ekish",
        focusMetricEn: "High Bare Soil Index · Kochia/Artemisia re-seeding",
      },
    ],
    drivers: [
      {
        period: "1994–2010",
        titleUz: "Suv manbalari atrofida me'yorsiz mol boqish",
        titleEn: "Unregulated borehole grazing density",
        detailUz: "Quduqlar atrofida chorva yuklamasi ruxsat etilgan sig'imdan 2.3 barobar oshib ketdi.",
        detailEn: "Stocking density near wells exceeded sustainable carrying capacity by 2.3x.",
        severity: "critical",
      },
      {
        period: "2011–2026",
        titleUz: "Mavsumiy almashlab boqishning yo'qolishi va qurg'oqchilik",
        titleEn: "Loss of seasonal rotation & spring heat stress",
        detailUz: "Yozgi LST +4.1 °C ga ko'tarilib, ildiz zonasi namligini 30% kamaytirdi.",
        detailEn: "Summer LST rose +4.1 °C while spring soil recharge dropped 30%.",
        severity: "elevated",
      },
    ],
    sensitivities: {
      revegetationGain: 0.072,
      grazingGain: 0.088,
      waterGain: 0.044,
      salinityGain: 0.046,
      climateVulnerability: 0.74,
    },
    defaultInterventions: {
      nativeRevegetation: 70,
      grazingReduction: 75,
      waterEfficiency: 55,
      salinityDrainage: 65,
    },
  },
  {
    id: "ustyurt",
    nameUz: "Ustyurt Platosi Yaylovlari",
    nameEn: "Ustyurt Plateau Piosphere Pastures",
    biomeUz: "Taqir-gipsli yarim cho'l yaylovi",
    biomeEn: "Takyr-Gypsum Semi-Desert Rangeland",
    coordinates: "43.45° N, 57.10° E",
    latCenter: 43.45,
    lonCenter: 57.1,
    areaKm2: 64000,
    mapPin: { x: 26, y: 26 },
    satelliteImage: "/src/assets/images/sat_ustyurt_pasture_1795957883154.jpg",
    sensors: "Sentinel-2 SAVI/BSI · Sentinel-1 SAR · Landsat 8/9",
    validation: {
      rSquared: 0.81,
      rmseKgHa: 36.8,
      f1Score: 0.84,
      groundPlots: 94,
      referenceSource: "Ustyurt Piosphere Field Survey (2020–2025)",
    },
    historicalSummaryUz:
      "Ustyurt platosida quduqlar atrofidagi radial chorva yo'llari (piosfera halqalari) tuproq qatlamini zichlashtirib, buyurg'un va keyreuk ozuqa butalarini siqib chiqargan.",
    historicalSummaryEn:
      "Converging livestock trails around sparse desert boreholes created severe piosphere degradation halos, compacting takyr soils and depleting perennial Anabasis-Salsola forage shrubs.",
    anchors: [
      { year: 1990, ndvi: 0.184, biomassKgHa: 420, soilMoisture: 0.128, surfaceTemp: 30.8, bareSoilIndex: 0.34, carryingCapacity: 3.4, actualStocking: 3.3 },
      { year: 1998, ndvi: 0.168, biomassKgHa: 372, soilMoisture: 0.118, surfaceTemp: 31.9, bareSoilIndex: 0.4, carryingCapacity: 3.0, actualStocking: 3.9 },
      { year: 2006, ndvi: 0.149, biomassKgHa: 315, soilMoisture: 0.106, surfaceTemp: 33.2, bareSoilIndex: 0.48, carryingCapacity: 2.5, actualStocking: 4.5 },
      { year: 2015, ndvi: 0.132, biomassKgHa: 264, soilMoisture: 0.095, surfaceTemp: 34.4, bareSoilIndex: 0.56, carryingCapacity: 2.0, actualStocking: 4.8 },
      { year: 2026, ndvi: 0.124, biomassKgHa: 238, soilMoisture: 0.089, surfaceTemp: 35.1, bareSoilIndex: 0.61, carryingCapacity: 1.8, actualStocking: 5.0 },
    ],
    zones: [
      {
        id: "ust-z1",
        labelUz: "Markaziy taqir suv yig'ish havzasi",
        labelEn: "Central Takyr Runoff Pan",
        xPct: 36,
        yPct: 50,
        polygonPoints: "12,32 54,26 58,72 14,76",
        focusMetricUz: "Mikro-suv to'plash · Tuproq qatqalog'i",
        focusMetricEn: "Micro-catchment runoff · Crust compaction",
      },
      {
        id: "ust-z2",
        labelUz: "Quduq atrofi piosfera halqalari",
        labelEn: "Borehole Piosphere Grazing Rings",
        xPct: 72,
        yPct: 56,
        polygonPoints: "56,28 92,30 90,88 58,84",
        focusMetricUz: "Radial yemirilish · Suv nuqtalarini almashtirish",
        focusMetricEn: "Radial trampling scars · Watering-point rotation",
      },
    ],
    drivers: [
      {
        period: "1995–2012",
        titleUz: "Ishlamay qolgan quduqlar va qolgan nuqtalarga yuklama",
        titleEn: "Borehole attrition concentrating herd pressure",
        detailUz: "Suv nuqtalari kamayishi bilan qolgan quduqlar atrofi 3 km radiusda butunlay taqirga aylandi.",
        detailEn: "Closure of outlying wells stripped vegetation within 3 km halos around active sites.",
        severity: "critical",
      },
      {
        period: "2013–2026",
        titleUz: "Orolbo'yi tuzli shamollari va tuproq qatqalog'i",
        titleEn: "Aralkum saline dust deposition & topsoil sealing",
        detailUz: "Sho'rlangan chang yuzani qotirib, yomg'ir suvining singishini 35% pasaytirdi.",
        detailEn: "Salt-dust crusting reduced rainwater infiltration by 35% on takyr margins.",
        severity: "elevated",
      },
    ],
    sensitivities: {
      revegetationGain: 0.064,
      grazingGain: 0.078,
      waterGain: 0.058,
      salinityGain: 0.052,
      climateVulnerability: 0.79,
    },
    defaultInterventions: {
      nativeRevegetation: 65,
      grazingReduction: 80,
      waterEfficiency: 75,
      salinityDrainage: 60,
    },
  },
  {
    id: "nurata",
    nameUz: "Nurota–Jizzax Adir Yaylovlari",
    nameEn: "Nurata–Jizzakh Foothill Steppe",
    biomeUz: "Adir va tog'oldi efemer-shuvoq yaylovi",
    biomeEn: "Semi-Arid Foothill Ephemeral Steppe",
    coordinates: "40.35° N, 66.95° E",
    latCenter: 40.35,
    lonCenter: 66.95,
    areaKm2: 14800,
    mapPin: { x: 118, y: 70 },
    satelliteImage: "/src/assets/images/sat_nurata_foothill_1795957883898.jpg",
    sensors: "Sentinel-2 NDVI/SAVI · SRTM Slope · Sentinel-1 SAR · CHIRPS",
    validation: {
      rSquared: 0.87,
      rmseKgHa: 54.2,
      f1Score: 0.89,
      groundPlots: 162,
      referenceSource: "Nurata Foothill Biomass Archive (2017–2025)",
    },
    historicalSummaryUz:
      "Nurota va Jizzax tog'oldi adirlarida qor-yomg'ir suvlarining tez oqib ketishi hamda erta bahorgi chorva haydash natijasida yonbag'ir jarlanishi (gully erosion) kuchaygan.",
    historicalSummaryEn:
      "Early-spring grazing before ephemeral root establishment triggered severe gully erosion across Nurata–Jizzakh foothill slopes, cutting peak palatable grass yield by 38%.",
    anchors: [
      { year: 1990, ndvi: 0.365, biomassKgHa: 980, soilMoisture: 0.215, surfaceTemp: 27.9, bareSoilIndex: 0.19, carryingCapacity: 7.4, actualStocking: 6.8 },
      { year: 1998, ndvi: 0.342, biomassKgHa: 895, soilMoisture: 0.201, surfaceTemp: 28.6, bareSoilIndex: 0.23, carryingCapacity: 6.8, actualStocking: 7.5 },
      { year: 2006, ndvi: 0.312, biomassKgHa: 785, soilMoisture: 0.186, surfaceTemp: 29.7, bareSoilIndex: 0.29, carryingCapacity: 6.0, actualStocking: 8.4 },
      { year: 2015, ndvi: 0.284, biomassKgHa: 675, soilMoisture: 0.171, surfaceTemp: 30.8, bareSoilIndex: 0.35, carryingCapacity: 5.1, actualStocking: 9.1 },
      { year: 2026, ndvi: 0.268, biomassKgHa: 610, soilMoisture: 0.162, surfaceTemp: 31.6, bareSoilIndex: 0.39, carryingCapacity: 4.6, actualStocking: 9.4 },
    ],
    zones: [
      {
        id: "nur-z1",
        labelUz: "Jarlangan adir yonbag'irlari",
        labelEn: "Gully-Eroded Foothill Slopes",
        xPct: 36,
        yPct: 58,
        polygonPoints: "14,34 52,30 56,84 16,86",
        focusMetricUz: "Yonbag'ir eroziyasi · Bahorgi dam olish rejimi",
        focusMetricEn: "Slope gully density · Spring rest-rotation",
      },
      {
        id: "nur-z2",
        labelUz: "Soy bo'yi yashil bufer kamari",
        labelEn: "Riparian Draw Forage Corridor",
        xPct: 70,
        yPct: 48,
        polygonPoints: "56,24 88,28 84,82 54,78",
        focusMetricUz: "Namlik saqlovchi o'simliklar · Izeng ekish",
        focusMetricEn: "Moisture-retaining shrubs · Contour seeding",
      },
    ],
    drivers: [
      {
        period: "1996–2013",
        titleUz: "Bahorgi vegetatsiya boshida erta mol boqish",
        titleEn: "Premature spring grazing during seed-set",
        detailUz: "Mart-aprel oylarida ko'p yillik boshoqli o'tlarning urug'lanishi to'xtab qolgan.",
        detailEn: "Heavy March–April grazing prevented perennial grass seed-bank replenishment.",
        severity: "critical",
      },
      {
        period: "2014–2026",
        titleUz: "Shiddatli jala yog'inlari va yuzaki tuproq yuvilishi",
        titleEn: "Intense convective storms & sheet erosion",
        detailUz: "O'simlik qoplami siyraklashgan adirlarda tuproq unumdor qatlami yuvilib ketmoqda.",
        detailEn: "Loss of root mat accelerated topsoil runoff along 8–18° foothill slopes.",
        severity: "elevated",
      },
    ],
    sensitivities: {
      revegetationGain: 0.092,
      grazingGain: 0.095,
      waterGain: 0.062,
      salinityGain: 0.068,
      climateVulnerability: 0.61,
    },
    defaultInterventions: {
      nativeRevegetation: 75,
      grazingReduction: 70,
      waterEfficiency: 60,
      salinityDrainage: 80,
    },
  },
  {
    id: "karshi",
    nameUz: "Qarshi Dashti Qorako'l Yaylovlari",
    nameEn: "Karshi Steppe Karakul Pastures",
    biomeUz: "Quruq dasht va qorako'l qo'ychilik hududi",
    biomeEn: "Dry Steppe Grazing Mosaic",
    coordinates: "38.86° N, 65.79° E",
    latCenter: 38.86,
    lonCenter: 65.79,
    areaKm2: 18400,
    mapPin: { x: 108, y: 90 },
    satelliteImage: "/src/assets/images/sat_karshi_steppe_1795957884391.jpg",
    sensors: "Sentinel-2 SAVI/NDWI · Sentinel-1 SAR · MODIS LST",
    validation: {
      rSquared: 0.85,
      rmseKgHa: 46.1,
      f1Score: 0.87,
      groundPlots: 121,
      referenceSource: "Kashkadarya Steppe Monitoring Grid (2019–2025)",
    },
    historicalSummaryUz:
      "Qarshi dashtining lalmikor va yarim quruq yaylov bloklarida qurg'oqchil yillar sonining ortishi va qo'y suruvlari zichligi ozuqa sifatini pasaytirib, sho'r dog'larni kengaytirdi.",
    historicalSummaryEn:
      "Increasing multi-year drought frequency and dense Karakul sheep stocking across Karshi steppe blocks degraded palatable shrub density and triggered localized salinization.",
    anchors: [
      { year: 1990, ndvi: 0.285, biomassKgHa: 720, soilMoisture: 0.176, surfaceTemp: 31.8, bareSoilIndex: 0.24, carryingCapacity: 5.5, actualStocking: 5.3 },
      { year: 1998, ndvi: 0.264, biomassKgHa: 655, soilMoisture: 0.164, surfaceTemp: 32.6, bareSoilIndex: 0.28, carryingCapacity: 5.0, actualStocking: 6.1 },
      { year: 2006, ndvi: 0.241, biomassKgHa: 580, soilMoisture: 0.149, surfaceTemp: 33.7, bareSoilIndex: 0.34, carryingCapacity: 4.4, actualStocking: 6.8 },
      { year: 2015, ndvi: 0.219, biomassKgHa: 505, soilMoisture: 0.135, surfaceTemp: 34.8, bareSoilIndex: 0.41, carryingCapacity: 3.8, actualStocking: 7.4 },
      { year: 2026, ndvi: 0.205, biomassKgHa: 462, soilMoisture: 0.126, surfaceTemp: 35.6, bareSoilIndex: 0.46, carryingCapacity: 3.5, actualStocking: 7.6 },
    ],
    zones: [
      {
        id: "kar-z1",
        labelUz: "Markaziy eroziya va quruq o'zan sektori",
        labelEn: "Central Dry-Drainage Erosion Block",
        xPct: 45,
        yPct: 50,
        polygonPoints: "24,24 62,24 66,76 26,78",
        focusMetricUz: "Ozuqa almashinuvi · Cheres/keyreuk ekish",
        focusMetricEn: "Paddock rotation · Salsola/Haloxylon strips",
      },
      {
        id: "kar-z2",
        labelUz: "Sharqiy qishki yaylov uchastkalari",
        labelEn: "Eastern Winter Grazing Paddocks",
        xPct: 78,
        yPct: 52,
        polygonPoints: "66,22 92,26 90,78 64,74",
        focusMetricUz: "Qishki biomassa zaxirasi · Suv taqsimoti",
        focusMetricEn: "Winter forage reserve · Trough distribution",
      },
    ],
    drivers: [
      {
        period: "1998–2015",
        titleUz: "Yaylov bloklarining chegaralanmagan foydalanilishi",
        titleEn: "Unfenced continuous block grazing",
        detailUz: "Qishki va yozgi yaylovlar o'rtasida dam berish sikli buzilgan.",
        detailEn: "Absence of paddock fencing eliminated seasonal rest recovery windows.",
        severity: "elevated",
      },
      {
        period: "2016–2026",
        titleUz: "Yozgi issiqlik anomaliyalari va bug'lanish",
        titleEn: "Extreme summer heat & moisture deficit",
        detailUz: "Iyun-avgust LST ko'rsatkichi o'rtachadan +3.4 °C yuqori saqlanmoqda.",
        detailEn: "June–August surface temperatures remained +3.4 °C above 1990s baseline.",
        severity: "critical",
      },
    ],
    sensitivities: {
      revegetationGain: 0.082,
      grazingGain: 0.086,
      waterGain: 0.056,
      salinityGain: 0.064,
      climateVulnerability: 0.68,
    },
    defaultInterventions: {
      nativeRevegetation: 65,
      grazingReduction: 75,
      waterEfficiency: 65,
      salinityDrainage: 70,
    },
  },
  {
    id: "zaamin_pasture",
    nameUz: "Zomin Baland Tog' Yaylovlari",
    nameEn: "Zaamin Sub-Alpine Summer Pastures",
    biomeUz: "Baland tog' archazor-o'tloq yozgi yaylovi",
    biomeEn: "Montane Meadow & Transhumance Pasture",
    coordinates: "39.72° N, 68.48° E",
    latCenter: 39.72,
    lonCenter: 68.48,
    areaKm2: 2680,
    mapPin: { x: 132, y: 78 },
    satelliteImage: "/src/assets/images/sat_zaamin_highlands_1795942901798.jpg",
    sensors: "Sentinel-2 NDVI · SRTM DEM · Sentinel-1 InSAR · ERA5-Land",
    validation: {
      rSquared: 0.89,
      rmseKgHa: 68.4,
      f1Score: 0.91,
      groundPlots: 86,
      referenceSource: "Turkestan Range Alpine Plot Network (2018–2025)",
    },
    historicalSummaryUz:
      "Turkiston tizmasidagi subalp yozgi yaylovlari o'rmon chizig'ini himoya qiladi, biroq chorva haydash muddatining uzayishi va qor zaxirasi kamayishi yonbag'ir o'tloqlarini siyraklashtirmoqda.",
    historicalSummaryEn:
      "Sub-alpine transhumance meadows along the Turkestan Range buffer regional watersheds, yet prolonged summer grazing and shrinking snowpack are thinning turf cover and juniper recruitment.",
    anchors: [
      { year: 1990, ndvi: 0.612, biomassKgHa: 1840, soilMoisture: 0.324, surfaceTemp: 17.8, bareSoilIndex: 0.09, carryingCapacity: 11.2, actualStocking: 9.8 },
      { year: 1998, ndvi: 0.598, biomassKgHa: 1760, soilMoisture: 0.314, surfaceTemp: 18.4, bareSoilIndex: 0.11, carryingCapacity: 10.6, actualStocking: 10.9 },
      { year: 2006, ndvi: 0.576, biomassKgHa: 1640, soilMoisture: 0.298, surfaceTemp: 19.2, bareSoilIndex: 0.14, carryingCapacity: 9.8, actualStocking: 11.6 },
      { year: 2015, ndvi: 0.554, biomassKgHa: 1525, soilMoisture: 0.282, surfaceTemp: 20.1, bareSoilIndex: 0.17, carryingCapacity: 9.0, actualStocking: 12.1 },
      { year: 2026, ndvi: 0.538, biomassKgHa: 1445, soilMoisture: 0.271, surfaceTemp: 20.8, bareSoilIndex: 0.19, carryingCapacity: 8.5, actualStocking: 12.4 },
    ],
    zones: [
      {
        id: "zam-z1",
        labelUz: "Quyi archa-o'tloq chegara zonasi",
        labelEn: "Sub-Alpine Grazing Transition Belt",
        xPct: 30,
        yPct: 55,
        polygonPoints: "12,30 48,26 52,82 14,86",
        focusMetricUz: "Turf zichligi · Yosh archa himoyasi",
        focusMetricEn: "Turf integrity · Juniper sapling protection",
      },
      {
        id: "zam-z2",
        labelUz: "Yuqori alp suvayirg'ich yaylovi",
        labelEn: "Upper Alpine Watershed Meadow",
        xPct: 68,
        yPct: 30,
        polygonPoints: "48,10 88,12 86,52 50,48",
        focusMetricUz: "Qor erishi namligi · Yozgi kvota",
        focusMetricEn: "Snowmelt recharge · Summer stocking cap",
      },
    ],
    drivers: [
      {
        period: "1995–2014",
        titleUz: "Yozgi yaylovlarda ortiqcha podalar to'planishi",
        titleEn: "High-density summer herd concentration",
        detailUz: "Suvayirg'ich o'tloqlarida chim qatlami buzilib, yomg'ir eroziyasi boshlandi.",
        detailEn: "Trampling disrupted alpine sod layer on steep grazing corridors.",
        severity: "elevated",
      },
      {
        period: "2015–2026",
        titleUz: "Qor qoplamining 22 kun erta erishi",
        titleEn: "22-day earlier snowpack melt",
        detailUz: "Avgust oyi ozuqa namligi 18% ga pasaydi.",
        detailEn: "Earlier snowmelt reduced late-summer forage moisture by 18%.",
        severity: "moderate",
      },
    ],
    sensitivities: {
      revegetationGain: 0.084,
      grazingGain: 0.088,
      waterGain: 0.048,
      salinityGain: 0.062,
      climateVulnerability: 0.59,
    },
    defaultInterventions: {
      nativeRevegetation: 70,
      grazingReduction: 80,
      waterEfficiency: 45,
      salinityDrainage: 75,
    },
  },
];

export const UI_COPY: Record<
  Language,
  {
    navEcosystems: string;
    navHistorical: string;
    navSimulator: string;
    navField: string;
    exportCsvBtn: string;
    exportJsonBtn: string;
    activeRegionLabel: string;
    epochLabel: string;
    historicalTag: string;
    projectedTag: string;
    interventionsTitle: string;
    sliderReveg: string;
    sliderGrazing: string;
    sliderWater: string;
    sliderSalinity: string;
    climateLabel: string;
    runAiBtn: string;
    runningAiBtn: string;
    resetBtn: string;
    saveScenarioBtn: string;
    layerOptical: string;
    layerNdvi: string;
    layerSar: string;
    layerSalinity: string;
    splitCompareLabel: string;
    kpiNdvi: string;
    kpiBiomass: string;
    kpiCapacity: string;
    kpiStability: string;
    vs2026: string;
    uncertaintyPrefix: string;
    trajectoryTitle: string;
    trajectorySubtitle: string;
    radarTitle: string;
    driversTitle: string;
    validationTitle: string;
    aiSectionTitle: string;
    aiSectionSubtitle: string;
    aiEmptyTitle: string;
    aiEmptyBody: string;
    comparisonTitle: string;
    fieldSectionTitle: string;
    fieldSectionSubtitle: string;
    bauLegend: string;
    activeLegend: string;
    historicalLegend: string;
  }
> = {
  en: {
    navEcosystems: "Pasture Twin",
    navHistorical: "Time Capsule",
    navSimulator: "AI Simulator",
    navField: "Validation",
    exportCsvBtn: "Export CSV",
    exportJsonBtn: "Export JSON",
    activeRegionLabel: "Pasture Conditions Digital Twin",
    epochLabel: "Time Capsule Horizon (1990–2050)",
    historicalTag: "Observed satellite archive",
    projectedTag: "Simulated recovery horizon",
    interventionsTitle: "Pasture Restoration Levers",
    sliderReveg: "Native fodder shrub seeding",
    sliderGrazing: "Stocking rate quota alignment",
    sliderWater: "Watering-point & runoff rotation",
    sliderSalinity: "Rotational paddock rest & crust care",
    climateLabel: "Climate Pathway (IPCC)",
    runAiBtn: "Run AI Scenario Analysis",
    runningAiBtn: "Analyzing Scenario...",
    resetBtn: "No Intervention",
    saveScenarioBtn: "Save to Matrix",
    layerOptical: "Optical (Sentinel-2)",
    layerNdvi: "SAVI / NDVI",
    layerSar: "SAR Moisture (S-1)",
    layerSalinity: "Bare Soil / LST",
    splitCompareLabel: "1995 Baseline ↔ Active State",
    kpiNdvi: "Vegetation Index (SAVI)",
    kpiBiomass: "Forage Biomass",
    kpiCapacity: "Carrying Capacity",
    kpiStability: "Pasture Health Score",
    vs2026: "vs 2026",
    uncertaintyPrefix: "Uncertainty",
    trajectoryTitle: "Pasture Time Capsule & Recovery Trajectory (1990–2050)",
    trajectorySubtitle:
      "Solid curve tracks empirical satellite observations (1990–2026) and active pasture restoration; dashed curve projects business-as-usual overgrazing.",
    radarTitle: "Rangeland Health Profile",
    driversTitle: "Historical Degradation & Validation",
    validationTitle: "Satellite-to-Ground Model Validation",
    aiSectionTitle: "AI Pasture Scenario Simulator",
    aiSectionSubtitle:
      "Synthesizes recovery probabilities, forage biomass gains, ecological risks, and field transect checks for the selected pasture configuration.",
    aiEmptyTitle: "Ready to evaluate pasture restoration scenario",
    aiEmptyBody:
      "Adjust grazing quotas, rotational rest, and native fodder seeding in the left console, then click \"Run AI Scenario Analysis\" for quantified impacts and field verification steps.",
    comparisonTitle: "Pasture Scenario Comparison Matrix",
    fieldSectionTitle: "Ground-Truthing & Field Trial Protocol",
    fieldSectionSubtitle:
      "Actionable transect measurements to verify positive simulated pasture solutions in real field plots before scaling.",
    bauLegend: "Business-as-Usual",
    activeLegend: "Active Restoration",
    historicalLegend: "Observed Archive (1990–2026)",
  },
  uz: {
    navEcosystems: "Yaylov Twin",
    navHistorical: "Vaqt Kapsulasi",
    navSimulator: "AI Simulyator",
    navField: "Validatsiya",
    exportCsvBtn: "CSV Yuklash",
    exportJsonBtn: "JSON Eksport",
    activeRegionLabel: "Yaylov Holati Digital Twin",
    epochLabel: "Vaqt Kapsulasi (1990–2050)",
    historicalTag: "Kuzatilgan sun'iy yo'ldosh arxivi",
    projectedTag: "Tiklash ssenariysi modeli",
    interventionsTitle: "Yaylovni Tiklash Choralari",
    sliderReveg: "Mahalliy ozuqa o'simliklarini ekish",
    sliderGrazing: "Chorva yuklamasini kvotalash",
    sliderWater: "Suv nuqtalari va namlik rotatsiyasi",
    sliderSalinity: "Almashlab boqish va dam berish",
    climateLabel: "Iqlim Ssenariysi (IPCC)",
    runAiBtn: "AI Ssenariyni Tahlil Qilish",
    runningAiBtn: "AI Tahlil Qilmoqda...",
    resetBtn: "Aralashuvsiz",
    saveScenarioBtn: "Taqqoslashga Saqlash",
    layerOptical: "Optik (Sentinel-2)",
    layerNdvi: "SAVI / NDVI",
    layerSar: "SAR Namlik (S-1)",
    layerSalinity: "Yalang'och Tuproq / LST",
    splitCompareLabel: "1995 Tarixiy ↔ Faol Holat",
    kpiNdvi: "Vegetatsiya Indeksi (SAVI)",
    kpiBiomass: "Ozuqa Biomassasi",
    kpiCapacity: "Yaylov Sig'imi",
    kpiStability: "Yaylov Salomatligi",
    vs2026: "2026 ga nisbatan",
    uncertaintyPrefix: "Noaniqlik",
    trajectoryTitle: "Yaylov Vaqt Kapsulasi va Tiklash Traektoriyasi (1990–2050)",
    trajectorySubtitle:
      "Qattiq chiziq kuzatilgan sun'iy yo'ldosh ma'lumotlari va tiklash ssenariysini, punktir chiziq esa nazoratsiz yaylov degradatsiyasi davomini ko'rsatadi.",
    radarTitle: "Yaylov Salomatlik Profili",
    driversTitle: "Degradatsiya Sabablari va Validatsiya",
    validationTitle: "Sun'iy Yo'ldosh va Dala Validatsiyasi",
    aiSectionTitle: "AI Yaylov Ssenariy Simulyatori",
    aiSectionSubtitle:
      "Tanlangan yaylov uchastkasi uchun tiklash muvaffaqiyati, ozuqa biomassasi o'sishi, xavf omillari va dala sinovi protokoli.",
    aiEmptyTitle: "Yaylov tiklash ssenariysini baholashga tayyor",
    aiEmptyBody:
      "Chap panelda almashlab boqish, chorva kvotasi va mahalliy o'simlik ekish choralarini sozlab, «AI Ssenariyni Tahlil Qilish» tugmasini bosing.",
    comparisonTitle: "Ssenariylar Taqqoslash Matritsasi",
    fieldSectionTitle: "Real Dala Sinovi Protokoli",
    fieldSectionSubtitle:
      "Ijobiy simulyatsiya natijalarini keng miqyosda qo'llashdan oldin dala maydonlarida tekshirish rejasi.",
    bauLegend: "Aralashuvsiz (BAU)",
    activeLegend: "Faol Tiklash Ssenariysi",
    historicalLegend: "Kuzatilgan Arxiv (1990–2026)",
  },
};
