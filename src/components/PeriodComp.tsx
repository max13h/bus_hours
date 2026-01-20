import type { PeriodType, DayType, Bus, DayOrBus } from "../types/types"

import DayComp from "./DayComp.tsx"
import HoursComp from "./HoursComp.tsx"

type PeriodProps = {
  periodType: PeriodType
  dayOrBus: DayOrBus
}

export default function PeriodComp({ periodType, dayOrBus }: PeriodProps) {
  const valuesIsBusType: boolean = Object.keys(dayOrBus).includes("230")
  return (
    <>
      <h3 className="text-lg bg-red-300">{periodType}</h3>
      {valuesIsBusType ? (
        <HoursComp bus={dayOrBus as Bus} />
      ) : (
        Object.entries(dayOrBus).map(([dayType, bus]) => (
          <DayComp key={dayType} dayType={dayType as DayType} bus={bus as Bus} />
        ))
      )}
    </>
  )
}
