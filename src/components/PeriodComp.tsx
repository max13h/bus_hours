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
      <details>
        <summary className="text-2xl font-bold">{periodType}</summary>
        <div className="bg-neutral-200 p-4 rounded-2xl">
          {valuesIsBusType ? (
            <HoursComp bus={dayOrBus as Bus} />
          ) : (
            Object.entries(dayOrBus).map(([dayType, bus]) => (
              <DayComp key={dayType} dayType={dayType as DayType} bus={bus as Bus} />
            ))
          )}
        </div>
      </details>
    </>
  )
}
