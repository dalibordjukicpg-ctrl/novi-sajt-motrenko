"use client";

/**
 * Novogodišnja tema: pahulje preko sajta (praznična hero slika je u home-hero-motrenko).
 * Datum se provjerava u browseru (stranice su keširane, pa server nije pouzdan),
 * a u admin panelu se tema ne prikazuje.
 */

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { HolidaySnowfall } from "@/components/site/holiday-snowfall";
import { isHolidayThemeActive } from "@/lib/holiday-theme";

export function HolidayTheme() {
  const pathname = usePathname();
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(isHolidayThemeActive());
  }, []);

  if (!active || pathname?.startsWith("/admin")) return null;
  return <HolidaySnowfall />;
}
