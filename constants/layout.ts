/** Szerokości i breakpointy — responsywny układ (telefon / tablet / desktop). */
export const layout = {
  breakpoints: {
    tablet: 768,
    desktop: 1024,
  },
  /** Ograniczenie szerokości tylko na wąskim telefonie (poniżej breakpoint.tablet). */
  maxContentWidth: {
    default: 800,
    form: 640,
    narrow: 448,
  },
  /** Siatka kafelków na szerokim ekranie */
  cardMinWidth: 340,
  gridMaxColumns: 4,
  gridGap: 16,
  /** Rozmiary miniatury zdjęcia pojazdu (50% poprzednich wartości) */
  vehiclePhoto: {
    card: 40,
    cardIcon: 16,
    formHeight: 80,
    detailHeight: 100,
    detailWidth: '50%' as const,
    detailPlaceholderIcon: 32,
  },
} as const;

export type ContentWidthVariant = keyof typeof layout.maxContentWidth;

/** Stała szerokość slotu nagłówka (lewo/prawo) — tytuł pozostaje wyśrodkowany. */
export const HEADER_SIDE_WIDTH = 96;
