import type { Bus, BusType, Hours } from "../types/types"

export const splitTimes = (busType: BusType, hours: Hours): string[] =>
  hours
    .split(/\s+/)
    .filter(Boolean)
    .map((el) => `${el}-${busType}`)

export const concatenateHours = (bus: Bus): string[] => {
  const allHours: string[] = []
  ;(Object.entries(bus) as [BusType, Hours][]).forEach(([busType, hours]) => {
    allHours.push(...splitTimes(busType, hours))
  })
  return allHours.sort()
}
