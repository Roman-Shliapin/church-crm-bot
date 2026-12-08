const FIRST_SEASON = 2026;
const SPLIT_YEAR = 2027;

function kyivYear(date) {
  const value = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Kyiv",
    year: "numeric",
  }).format(date);
  return Number(value);
}

export function seasonFromDate(date) {
  const parsed = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(parsed.getTime())) return FIRST_SEASON;
  const year = kyivYear(parsed);
  if (!Number.isFinite(year)) return FIRST_SEASON;
  return year < SPLIT_YEAR ? FIRST_SEASON : year;
}

export function currentSeason(now = new Date()) {
  return seasonFromDate(now);
}

export function currentSeasonFilter(now = new Date()) {
  const season = currentSeason(now);
  if (season === FIRST_SEASON) {
    return {
      $or: [
        { season: FIRST_SEASON },
        { season: { $exists: false } },
        { season: null },
      ],
    };
  }
  return { season };
}
