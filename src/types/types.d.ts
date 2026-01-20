export type DirectionType = "Ittenheim vers Strasbourg" | "Strasbourg vers Ittenheim"
export type Data = Record<DirectionType, Period>

export type PeriodType =
  | "Période scolaire"
  | "Période de vacances scolaires"
  | "Dimanche et jours ferié"
export type Period = Record<PeriodType, DayOrBus>

export type DayType = "Lundi au vendredi" | "Samedi"
export type DayOrBus = Bus | Record<DayType, Bus>

export type BusType = "230" | "205"
export type Bus = Record<BusType, Hours>

export type Hours = string
