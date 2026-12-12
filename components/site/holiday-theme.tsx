"use client";

/**
 * Novogodišnja tema: beba sa kapicom u pozadini + pahulje preko sajta.
 * Datum se provjerava u browseru (stranice su keširane, pa server nije pouzdan),
 * a u admin panelu se tema ne prikazuje.
 */

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { HolidayBackdrop } from "@/components/site/holiday-backdrop";
import { HolidaySnowfall } from "@/components/site/holiday-snowfall";
import { isHolidayThemeActive } from "@/lib/holiday-theme";

export function HolidayTheme() {
  const pathname = usePathname();
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(isHolidayThemeActive());
  }, []);

  if (!active || pathname?.startsWith("/admin")) return null;
  return (
    <>
      <HolidayBackdrop />
      <HolidaySnowfall />
    </>
  );
}
