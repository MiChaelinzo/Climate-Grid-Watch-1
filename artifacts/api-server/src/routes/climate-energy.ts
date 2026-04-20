import { Router, type IRouter } from "express";
import {
  GetClimateEnergyActionsResponse,
  GetClimateEnergyEventsResponse,
  GetClimateEnergyForecastResponse,
  GetClimateEnergyOverviewResponse,
  GetClimateEnergyRegionsResponse,
  GetClimateEnergyTrendsResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

const trends = [
  { date: "2026-03-22", heatIndex: 78, demandGw: 404, renewableShare: 34, reserveMargin: 18.4, co2Intensity: 372, aqi: 44, ozonePpb: 48 },
  { date: "2026-03-23", heatIndex: 81, demandGw: 418, renewableShare: 33, reserveMargin: 17.1, co2Intensity: 381, aqi: 51, ozonePpb: 53 },
  { date: "2026-03-24", heatIndex: 86, demandGw: 436, renewableShare: 31, reserveMargin: 15.3, co2Intensity: 399, aqi: 58, ozonePpb: 59 },
  { date: "2026-03-25", heatIndex: 91, demandGw: 459, renewableShare: 29, reserveMargin: 12.9, co2Intensity: 421, aqi: 71, ozonePpb: 66 },
  { date: "2026-03-26", heatIndex: 96, demandGw: 487, renewableShare: 27, reserveMargin: 10.4, co2Intensity: 447, aqi: 84, ozonePpb: 74 },
  { date: "2026-03-27", heatIndex: 101, demandGw: 512, renewableShare: 26, reserveMargin: 8.8, co2Intensity: 468, aqi: 96, ozonePpb: 82 },
  { date: "2026-03-28", heatIndex: 104, demandGw: 529, renewableShare: 28, reserveMargin: 7.6, co2Intensity: 476, aqi: 109, ozonePpb: 88 },
  { date: "2026-03-29", heatIndex: 99, demandGw: 503, renewableShare: 32, reserveMargin: 9.7, co2Intensity: 439, aqi: 91, ozonePpb: 77 },
  { date: "2026-03-30", heatIndex: 94, demandGw: 474, renewableShare: 35, reserveMargin: 12.1, co2Intensity: 411, aqi: 74, ozonePpb: 65 },
  { date: "2026-03-31", heatIndex: 89, demandGw: 451, renewableShare: 38, reserveMargin: 14.6, co2Intensity: 392, aqi: 61, ozonePpb: 57 },
  { date: "2026-04-01", heatIndex: 85, demandGw: 437, renewableShare: 41, reserveMargin: 16.2, co2Intensity: 365, aqi: 55, ozonePpb: 51 },
  { date: "2026-04-02", heatIndex: 88, demandGw: 449, renewableShare: 39, reserveMargin: 14.9, co2Intensity: 379, aqi: 63, ozonePpb: 58 },
  { date: "2026-04-03", heatIndex: 93, demandGw: 471, renewableShare: 36, reserveMargin: 12.8, co2Intensity: 406, aqi: 76, ozonePpb: 69 },
  { date: "2026-04-04", heatIndex: 97, demandGw: 492, renewableShare: 34, reserveMargin: 10.6, co2Intensity: 431, aqi: 88, ozonePpb: 79 },
  { date: "2026-04-05", heatIndex: 102, demandGw: 518, renewableShare: 30, reserveMargin: 8.2, co2Intensity: 462, aqi: 103, ozonePpb: 86 },
  { date: "2026-04-06", heatIndex: 106, demandGw: 541, renewableShare: 28, reserveMargin: 6.9, co2Intensity: 491, aqi: 118, ozonePpb: 94 },
  { date: "2026-04-07", heatIndex: 103, demandGw: 524, renewableShare: 31, reserveMargin: 8.1, co2Intensity: 459, aqi: 106, ozonePpb: 87 },
  { date: "2026-04-08", heatIndex: 95, demandGw: 486, renewableShare: 37, reserveMargin: 11.5, co2Intensity: 417, aqi: 82, ozonePpb: 72 },
  { date: "2026-04-09", heatIndex: 90, demandGw: 458, renewableShare: 42, reserveMargin: 14.1, co2Intensity: 386, aqi: 68, ozonePpb: 61 },
  { date: "2026-04-10", heatIndex: 87, demandGw: 444, renewableShare: 44, reserveMargin: 15.7, co2Intensity: 361, aqi: 59, ozonePpb: 54 },
];

const regions = [
  { id: "ercot", name: "Texas / ERCOT", weatherRisk: 86, gridStress: 91, renewableShare: 31, reserveMargin: 7.4, emissionsIntensity: 454, aqi: 74, primaryDriver: "Heat-driven cooling load", recommendation: "Pre-stage demand response and monitor evening solar ramp risk." },
  { id: "caiso", name: "California / CAISO", weatherRisk: 72, gridStress: 77, renewableShare: 48, reserveMargin: 9.8, emissionsIntensity: 238, aqi: 89, primaryDriver: "Smoke and evening net load", recommendation: "Shift flexible demand before sunset and track ozone-sensitive basins." },
  { id: "miso", name: "Midcontinent / MISO", weatherRisk: 64, gridStress: 69, renewableShare: 29, reserveMargin: 12.2, emissionsIntensity: 521, aqi: 58, primaryDriver: "Thermal fleet cycling", recommendation: "Increase reserve transparency and prioritize lower-carbon dispatch." },
  { id: "pjm", name: "Mid-Atlantic / PJM", weatherRisk: 58, gridStress: 63, renewableShare: 18, reserveMargin: 15.1, emissionsIntensity: 486, aqi: 62, primaryDriver: "Peak load congestion", recommendation: "Watch gas generator outage sensitivity during hot weekdays." },
  { id: "nyiso", name: "New York / NYISO", weatherRisk: 49, gridStress: 52, renewableShare: 34, reserveMargin: 18.8, emissionsIntensity: 277, aqi: 47, primaryDriver: "Urban load concentration", recommendation: "Coordinate local voltage support in dense downstate zones." },
  { id: "spp", name: "Great Plains / SPP", weatherRisk: 61, gridStress: 55, renewableShare: 54, reserveMargin: 16.7, emissionsIntensity: 344, aqi: 41, primaryDriver: "Wind volatility", recommendation: "Use wind forecast confidence bands for commitment planning." },
];

const events = [
  { id: "evt-101", date: "2026-04-06", region: "Texas / ERCOT", category: "grid" as const, severity: "critical" as const, title: "Reserve margin below 7% during heat peak", description: "Modeled cooling demand pushed evening reserve margins into emergency-watch territory while wind output softened after sunset.", attributedLoadGw: 34.2, affectedPopulationMillions: 21.4 },
  { id: "evt-102", date: "2026-04-05", region: "California / CAISO", category: "air" as const, severity: "warning" as const, title: "Ozone and smoke compound air-quality burden", description: "Ozone exceeded sensitive-group thresholds while stagnant winds raised fine-particle exposure risk in inland basins.", attributedLoadGw: 11.6, affectedPopulationMillions: 14.8 },
  { id: "evt-103", date: "2026-04-03", region: "Midcontinent / MISO", category: "emissions" as const, severity: "warning" as const, title: "Carbon intensity spike from thermal dispatch", description: "Lower renewable output and higher cooling demand shifted marginal generation toward fossil units for two evening peaks.", attributedLoadGw: 18.9, affectedPopulationMillions: 9.7 },
  { id: "evt-104", date: "2026-03-28", region: "Great Plains / SPP", category: "weather" as const, severity: "watch" as const, title: "Wind ramp uncertainty elevated", description: "Forecast spread widened for a late-day wind drop, increasing balancing needs across high-renewable zones.", attributedLoadGw: 7.8, affectedPopulationMillions: 3.1 },
  { id: "evt-105", date: "2026-03-26", region: "Mid-Atlantic / PJM", category: "grid" as const, severity: "watch" as const, title: "Urban peak congestion risk", description: "High humidity and weekday commercial load increased local congestion exposure near dense demand centers.", attributedLoadGw: 13.4, affectedPopulationMillions: 18.2 },
];

const forecast = [
  { date: "2026-04-11", demandGw: 462, heatRisk: 68, renewableShare: 39, reserveMargin: 13.8, expectedAqi: 67, riskScore: 61, confidence: 84 },
  { date: "2026-04-12", demandGw: 488, heatRisk: 74, renewableShare: 36, reserveMargin: 11.9, expectedAqi: 76, riskScore: 69, confidence: 81 },
  { date: "2026-04-13", demandGw: 517, heatRisk: 83, renewableShare: 33, reserveMargin: 9.2, expectedAqi: 91, riskScore: 78, confidence: 78 },
  { date: "2026-04-14", demandGw: 548, heatRisk: 91, renewableShare: 29, reserveMargin: 6.8, expectedAqi: 112, riskScore: 88, confidence: 74 },
  { date: "2026-04-15", demandGw: 536, heatRisk: 87, renewableShare: 31, reserveMargin: 7.6, expectedAqi: 104, riskScore: 84, confidence: 76 },
  { date: "2026-04-16", demandGw: 501, heatRisk: 75, renewableShare: 38, reserveMargin: 11.4, expectedAqi: 82, riskScore: 70, confidence: 80 },
  { date: "2026-04-17", demandGw: 469, heatRisk: 62, renewableShare: 44, reserveMargin: 15.9, expectedAqi: 61, riskScore: 55, confidence: 83 },
];

const actions = [
  { id: "act-1", priority: "immediate" as const, region: "Texas / ERCOT", action: "Activate dispatchable demand response for the April 14 evening peak.", rationale: "Forecast reserve margin drops to 6.8% as cooling load and sunset ramp overlap.", expectedImpact: "Reduce peak exposure by 2.4 GW and lift margin above 8%.", owner: "Grid operations", confidence: 82 },
  { id: "act-2", priority: "immediate" as const, region: "California / CAISO", action: "Pre-cool flexible commercial load before the evening ramp.", rationale: "Air-quality risk and net-load ramp both intensify during late afternoon.", expectedImpact: "Shift 1.1 GW away from high-emissions dispatch hours.", owner: "Demand flexibility", confidence: 79 },
  { id: "act-3", priority: "next-24h" as const, region: "Midcontinent / MISO", action: "Prepare lower-carbon replacement reserves for thermal fleet cycling.", rationale: "Carbon intensity remains sensitive to renewable dips during heat-driven peaks.", expectedImpact: "Avoid 14-18 kg/MWh of marginal emissions intensity.", owner: "Market operations", confidence: 76 },
  { id: "act-4", priority: "next-24h" as const, region: "Mid-Atlantic / PJM", action: "Increase monitoring of urban congestion and gas outage sensitivity.", rationale: "Humidity and weekday commercial load can stress dense load pockets.", expectedImpact: "Reduce local reliability surprise risk during afternoon peaks.", owner: "Reliability coordination", confidence: 73 },
  { id: "act-5", priority: "monitor" as const, region: "Great Plains / SPP", action: "Track wind forecast spread and commitment confidence bands.", rationale: "High renewable share lowers emissions but increases balancing sensitivity.", expectedImpact: "Improve reserve commitment timing without over-procuring thermal backup.", owner: "Forecast desk", confidence: 85 },
];

router.get("/climate-energy/overview", (_req, res): void => {
  const overview = {
    generatedAt: new Date().toISOString(),
    dataWindow: "20-day operational scenario, March-April 2026",
    riskNarrative: "The highest combined risk is concentrated in Texas and California, where heat, evening ramping, and air-quality exposure overlap. Reserve margins recover when renewable share rises above 38%, while carbon intensity spikes during heat-driven thermal dispatch.",
    metrics: [
      { id: "grid-stress", label: "Grid stress index", value: 78, displayValue: "78 / 100", unit: "index", change: 14.2, trend: "up" as const, status: "elevated" as const, detail: "Peak stress rose with cooling demand and lower evening reserves." },
      { id: "reserve-margin", label: "Lowest reserve margin", value: 6.9, displayValue: "6.9%", unit: "%", change: -5.3, trend: "down" as const, status: "severe" as const, detail: "Minimum modeled reserve margin occurred during the April 6 heat peak." },
      { id: "renewables", label: "Average renewable share", value: 34.8, displayValue: "34.8%", unit: "%", change: 3.7, trend: "up" as const, status: "improving" as const, detail: "Wind and solar recovery helped reduce thermal dispatch after the peak." },
      { id: "co2", label: "Carbon intensity", value: 419, displayValue: "419 kg/MWh", unit: "kg/MWh", change: 9.6, trend: "up" as const, status: "elevated" as const, detail: "Emissions intensity rose when peak demand coincided with lower renewable output." },
      { id: "aqi", label: "Peak air quality index", value: 118, displayValue: "118 AQI", unit: "AQI", change: 22.1, trend: "up" as const, status: "elevated" as const, detail: "Sensitive-group air-quality risk coincided with heat and stagnant air." },
    ],
    sourceNotes: [
      "Schema aligned to NOAA climate/weather, EIA electricity, and EPA air-quality concepts.",
      "Values are seeded operational scenario data for the MVP because NOAA NCEI, EIA, and EPA AQS credentialed API access is not connected in this workspace.",
      "The API contract is ready to swap in live agency fetchers once tokens or approved public endpoints are provided.",
    ],
  };

  res.json(GetClimateEnergyOverviewResponse.parse(overview));
});

router.get("/climate-energy/trends", (_req, res): void => {
  res.json(GetClimateEnergyTrendsResponse.parse(trends));
});

router.get("/climate-energy/regions", (_req, res): void => {
  res.json(GetClimateEnergyRegionsResponse.parse(regions));
});

router.get("/climate-energy/events", (_req, res): void => {
  res.json(GetClimateEnergyEventsResponse.parse(events));
});

router.get("/climate-energy/forecast", (_req, res): void => {
  res.json(GetClimateEnergyForecastResponse.parse(forecast));
});

router.get("/climate-energy/actions", (_req, res): void => {
  res.json(GetClimateEnergyActionsResponse.parse(actions));
});

export default router;
