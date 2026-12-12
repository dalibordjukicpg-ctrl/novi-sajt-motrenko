/**
 * Novogodišnja tema — kada je uključena.
 *
 * Sama se pali i gasi po datumu (bez ručnog gašenja poslije praznika).
 * Ručno uključivanje/isključivanje: env NEXT_PUBLIC_HOLIDAY_THEME=on | off (prepisuje datume; važi od sljedećeg builda).
 * Tema se pali/gasi po datumu, bez novog deploya.
 */

/** Prvi dan teme: 1. decembar. */
const START = { month: 12, day: 1 };
/** Zadnji dan teme: 15. januar (uključujući pravoslavnu Novu godinu 14.1.). */
const END = { month: 1, day: 15 };

export function isHolidayThemeActive(now: Date = new Date()): boolean {
  const override = process.env.NEXT_PUBLIC_HOLIDAY_THEME?.trim().toLowerCase();
  if (override === "on") return true;
  if (override === "off") return false;

  // Datum po crnogorskom vremenu, da server (često UTC) i browser daju isti odgovor.
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Podgorica",
    month: "numeric",
    day: "numeric",
  }).formatToParts(now);
  const month = Number(parts.find((p) => p.type === "month")?.value);
  const day = Number(parts.find((p) => p.type === "day")?.value);
  if (month === START.month) return day >= START.day;
  if (month === END.month) return day <= END.day;
  return false;
}
