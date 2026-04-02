export const CATEGORIES = [
  { value: "taklinger", label: "Taklinger" },
  { value: "dogso_spa", label: "DOGSO/SPA" },
  { value: "straffespark", label: "Straffespark" },
  { value: "hands", label: "Hands" },
  { value: "offside", label: "Offside" },
  { value: "management", label: "Management" },
  { value: "samarbeid", label: "Samarbeid" },
  { value: "laws_of_the_game", label: "Laws of the Game" },
] as const;

export const LEAGUES = [
  { value: "eliteserien", label: "Eliteserien" },
  { value: "obos", label: "OBOS-ligaen" },
  { value: "toppserien", label: "Toppserien" },
  { value: "1div_kvinner", label: "1. divisjon kvinner" },
  { value: "2div_menn", label: "2. divisjon menn" },
] as const;

export const TECHNICAL_DECISIONS = [
  { value: "play_on", label: "Spill videre" },
  { value: "indirect_fk", label: "Indirekte frispark" },
  { value: "direct_fk", label: "Direkte frispark" },
  { value: "penalty", label: "Straffespark" },
] as const;

export const SEVERITIES = [
  { value: "no_offence", label: "Ingen forseelse" },
  { value: "careless", label: "Uforsiktig" },
  { value: "reckless", label: "Hensynsløst" },
  { value: "borderline", label: "Grensetilfelle" },
  { value: "sfp_vc", label: "Grovt spill / Voldsom opptreden" },
] as const;

export const ROUNDS = Array.from({ length: 30 }, (_, i) => i + 1);

export function getCategoryLabel(value: string) {
  return CATEGORIES.find((c) => c.value === value)?.label ?? value;
}

export function getLeagueLabel(value: string) {
  return LEAGUES.find((l) => l.value === value)?.label ?? value;
}

export function getTechnicalDecisionLabel(value: string) {
  return TECHNICAL_DECISIONS.find((d) => d.value === value)?.label ?? value;
}

export function getSeverityLabel(value: string) {
  return SEVERITIES.find((s) => s.value === value)?.label ?? value;
}
